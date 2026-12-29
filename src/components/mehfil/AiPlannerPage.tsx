import React, { useEffect, useState } from 'react';
import { Wand2, Send, Info, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

interface Msg {
  role: 'user' | 'assistant';
  text: string;
  data?: any;
}

export const AiPlannerPage: React.FC<{ initialQuery?: string }> = ({ initialQuery }) => {
  const { navigate, setCheckoutPayload } = useMehfil();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [state, setState] = useState<any>({});
  const [input, setInput] = useState(
    initialQuery || 'We are 10 friends from Vapi. Our budget is ₹12,000 per person. We need a private pool villa, DJ, food and transportation for two nights in Goa.'
  );
  const [loading, setLoading] = useState(false);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await api.post('/api/ai-planner', { message: text, state });
      setState(res.extracted || state);
      setMessages((m) => [...m, { role: 'assistant', text: res.reply, data: res }]);
    } catch (e: any) {
      setMessages((m) => [...m, { role: 'assistant', text: `Error: ${e.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) send(initialQuery);
  }, []);

  const lastData = [...messages].reverse().find((m) => m.data)?.data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B] inline-flex items-center gap-1">
            <Wand2 className="w-3.5 h-3.5" /> English • Hindi • Hinglish • Gujarati-ready
          </span>
          <h1 className="text-3xl font-extrabold text-[#222222] mt-0.5">Plan My Mehfil</h1>
        </div>
        <div className="px-3.5 py-2 rounded-2xl bg-white border border-[#D4AF77]/50 text-[11px] text-[#4C4552] flex items-center gap-2 max-w-md">
          <Info className="w-4 h-4 text-[#B45309] shrink-0" />
          <span>Rule-based planner querying live SQLite demo inventory (no external LLM key required). Never fabricates prices or availability.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Conversation column */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#491039]/10 shadow-card flex flex-col h-[560px]">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <span className="text-xs font-bold text-[#491039]">Conversational Brief</span>
            <button onClick={() => { setMessages([]); setState({}); }} className="text-[11px] font-semibold text-[#68606E] hover:text-[#FF485B]">New chat</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="space-y-3 text-xs text-[#68606E]">
                <p>Tell me what you’re planning — in English, Hindi, Hinglish, or Gujarati transliteration.</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'We are 10 friends from Vapi. Budget ₹12,000/person. Pool villa, DJ, food & transport for 2 nights in Goa.',
                    'Goa mein 10 dost ke liye bachelor party under 12000 per person',
                    'Royal pre-wedding shoot in Udaipur under ₹50,000',
                  ].map((ex) => (
                    <button key={ex} onClick={() => send(ex)} className="text-left p-2.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/10 hover:border-[#FF485B] text-[#222222] font-medium">
                      “{ex}”
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${m.role === 'user' ? 'bg-[#491039] text-white' : 'bg-[#FFF9F2] text-[#222222] border border-[#491039]/10'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs text-[#68606E] animate-pulse">Searching live database inventory…</div>}
          </div>

          {/* Quick conversational tweaks */}
          {lastData && (
            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {['Remove the DJ', 'Add a yacht party', 'Reduce my budget', 'Change Goa to Lonavala', 'Include transportation', 'Show options near Vapi'].map((cmd) => (
                <button key={cmd} onClick={() => send(cmd)} className="px-2.5 py-1 rounded-full bg-[#FBF3F8] hover:bg-[#491039] hover:text-white text-[#491039] text-[10px] font-bold shrink-0 transition-colors">
                  {cmd}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-3 border-t border-gray-100 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type "Remove the DJ" or describe your celebration...'
              className="flex-1 px-4 py-2.5 rounded-full bg-[#FFF9F2] border border-[#491039]/15 text-xs focus:outline-none focus:border-[#491039]"
            />
            <button type="submit" className="p-2.5 rounded-full bg-[#FF485B] text-white hover:bg-[#E82E42]" aria-label="Send">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Recommendations column */}
        <div className="lg:col-span-7 space-y-4">
          {lastData?.extracted && (
            <div className="bg-white rounded-2xl p-4 border border-[#491039]/10 flex flex-wrap gap-2 text-[11px]">
              <span className="font-bold text-[#491039] mr-1">Extracted brief:</span>
              {lastData.extracted.origin && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">Origin: <strong>{lastData.extracted.origin}</strong></span>}
              {lastData.extracted.destination && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">To: <strong>{lastData.extracted.destination}</strong></span>}
              {lastData.extracted.occasion && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">{lastData.extracted.occasion}</span>}
              {lastData.extracted.guests && <span className="px-2 py-0.5 rounded-full bg-[#FFF9F2]">{lastData.extracted.guests} guests</span>}
              {lastData.extracted.budget_per_person && <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] font-bold">₹{Number(lastData.extracted.budget_per_person).toLocaleString('en-IN')}/pp</span>}
              {(lastData.extracted.mandatory || []).map((t: string) => <span key={t} className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039]">+ {t}</span>)}
              {(lastData.extracted.excluded || []).map((t: string) => <span key={t} className="px-2 py-0.5 rounded-full bg-[#FFF1F2] text-[#C41D31]">− {t}</span>)}
            </div>
          )}

          {lastData?.compatibility_warnings?.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B]/40 text-xs text-[#92400E] flex gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div><strong>Compatibility note:</strong> {lastData.compatibility_warnings[0].title} — {lastData.compatibility_warnings[0].suggestion}</div>
            </div>
          )}

          {!lastData ? (
            <div className="bg-white rounded-3xl p-12 border border-[#491039]/10 text-center space-y-2">
              <Sparkles className="w-8 h-8 text-[#FF485B] mx-auto" />
              <h3 className="font-bold text-base text-[#222222]">Ready to build your plan</h3>
              <p className="text-xs text-[#68606E]">Hit send on the left to match up to 4 real picks: Best Value, Lowest Total Price, Premium Pick & Closest Match.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(lastData.recommendations || []).map((rec: any) => (
                <div key={rec.id} className="bg-white rounded-2xl overflow-hidden border border-[#491039]/10 shadow-soft flex flex-col justify-between">
                  <div>
                    <div className="relative h-36">
                      <img src={rec.cover_image} alt={rec.title} className="w-full h-full object-cover" />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#491039] text-white text-[10px] font-bold">{rec.pick_label}</span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/95 text-[#222222] text-[10px] font-bold tabular-nums">
                        {rec.budget_utilization_pct}% of budget
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="text-[10px] font-bold uppercase text-[#FF485B]">{rec.city} • {rec.duration_days}D/{rec.duration_nights}N • ★ {rec.rating}</div>
                      <h4 className="font-bold text-sm text-[#222222] leading-snug">{rec.title}</h4>
                      {rec.adjustments?.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {rec.adjustments.map((a: string) => (
                            <span key={a} className="text-[10px] px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] font-semibold">{a}</span>
                          ))}
                        </div>
                      )}
                      <div className="text-[11px] text-[#68606E] line-clamp-2">{(rec.inclusions || []).slice(0, 3).join(' • ')}</div>
                    </div>
                  </div>
                  <div className="p-4 pt-3 border-t border-gray-100 flex items-center justify-between tabular-nums">
                    <div>
                      <div className="text-base font-extrabold text-[#491039]">₹{Number(rec.adjusted_total).toLocaleString('en-IN')}</div>
                      <div className="text-[10px] text-[#68606E]">₹{Number(rec.adjusted_per_person).toLocaleString('en-IN')}/person</div>
                    </div>
                    <div className="flex gap-1.5">
                      <button onClick={() => navigate('package-details', { id: rec.id })} className="px-3 py-1.5 rounded-full border border-[#491039]/15 text-[11px] font-bold">Details</button>
                      <button
                        onClick={() => {
                          setCheckoutPayload({
                            package_id: rec.id,
                            title: rec.title,
                            city: rec.city,
                            category: rec.vertical,
                            occasion: rec.occasion,
                            base_subtotal: rec.adjusted_total,
                            guests_count: state.guests || 10,
                            source_type: 'ai_planner',
                            cover_image: rec.cover_image,
                          });
                          navigate('checkout');
                        }}
                        className="px-3 py-1.5 rounded-full bg-[#FF485B] text-white text-[11px] font-bold inline-flex items-center gap-0.5"
                      >
                        Book <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
