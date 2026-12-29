import React, { useEffect, useState, useCallback } from 'react';
import { Users, EyeOff, Eye, Share2, Plus, CheckCircle2, Vote, Sparkles, DollarSign } from 'lucide-react';
import { api } from '../../lib/api';
import { useMehfil } from '../../context/MehfilContext';

export const CirclePage: React.FC = () => {
  const { showToast, navigate } = useMehfil();
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string>('grp-rahul');
  const [detail, setDetail] = useState<any>(null);
  const [previewAsGroom, setPreviewAsGroom] = useState(false);
  const [newMember, setNewMember] = useState('');
  const [newGroupName, setNewGroupName] = useState('');

  const loadGroups = () => api.get('/api/groups').then((r) => setGroups(r.groups || [])).catch(() => {});
  const loadDetail = useCallback(() => {
    if (!selectedId) return;
    const qs = previewAsGroom ? '?as_member=gm-rahul-groom' : '';
    api.get(`/api/groups/${selectedId}${qs}`).then(setDetail).catch(() => {});
  }, [selectedId, previewAsGroom]);

  useEffect(() => { loadGroups(); }, []);
  useEffect(() => { loadDetail(); }, [loadDetail]);

  const vote = async (pollId: string, optionId: string) => {
    await api.post(`/api/groups/${selectedId}/vote`, { poll_id: pollId, option_id: optionId, member_id: 'gm-aarav' });
    showToast('Vote recorded!');
    loadDetail();
  };

  const setSponsorMode = async (mode: string) => {
    await api.post(`/api/groups/${selectedId}/sponsorship`, { sponsorship_mode: mode });
    showToast(`Split updated to "${mode.replace('_', ' ')}" — exact rupee reconciliation active`);
    loadDetail();
  };

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.trim()) return;
    await api.post(`/api/groups/${selectedId}/members`, { name: newMember.trim(), role: 'member' });
    setNewMember('');
    showToast('Friend invited — shares recalculated automatically!');
    loadDetail();
  };

  const recordPay = async (memberId: string, amount: number) => {
    await api.post(`/api/groups/${selectedId}/record-contribution`, { member_id: memberId, amount });
    showToast(`Recorded ₹${amount.toLocaleString('en-IN')} sandbox contribution!`);
    loadDetail();
  };

  const createGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    const r = await api.post('/api/groups', { name: newGroupName.trim(), destination: 'Goa', occasion: 'Bachelor Party', target_total_amount: 80000 });
    setNewGroupName('');
    await loadGroups();
    setSelectedId(r.id);
    showToast(`Group created! Invite code: ${r.invite_code}`);
  };

  const daysLeft = detail?.group?.event_date
    ? Math.max(0, Math.ceil((new Date(detail.group.event_date).getTime() - Date.now()) / 86400000))
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF485B] inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> Mehfil Circle • Group Planning
          </span>
          <h1 className="text-3xl font-extrabold text-[#222222]">Plan together. Split fairly.</h1>
        </div>
        <form onSubmit={createGroup} className="flex gap-2">
          <input value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} placeholder="New group name..." className="px-3.5 py-2 rounded-full bg-white border border-[#491039]/15 text-xs font-semibold" />
          <button type="submit" className="px-4 py-2 rounded-full bg-[#491039] text-white text-xs font-bold inline-flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Create Group
          </button>
        </form>
      </div>

      {/* Group switcher */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {groups.map((g) => (
          <button key={g.id} onClick={() => { setSelectedId(g.id); setPreviewAsGroom(false); }} className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 ${selectedId === g.id ? 'bg-[#491039] text-white' : 'bg-white border border-[#491039]/15'}`}>
            {g.name} ({g.member_count})
          </button>
        ))}
      </div>

      {detail && (
        <div className="space-y-6">
          {/* Group Hero Banner */}
          <div className="rounded-3xl bg-[#491039] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF485B] font-bold">{daysLeft} days to go</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-mono">Invite: {detail.group.invite_code}</span>
                {detail.group.surprise_mode === 1 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF77] text-[#210519] font-bold inline-flex items-center gap-1">
                    <EyeOff className="w-3 h-3" /> Surprise Mode ON
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">{detail.group.name}</h2>
              <p className="text-xs text-white/80">{detail.group.occasion} • {detail.group.destination} • {detail.group.event_date}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {detail.group.surprise_mode === 1 && (
                <button
                  onClick={() => setPreviewAsGroom((v) => !v)}
                  className={`px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${previewAsGroom ? 'bg-[#D4AF77] text-[#210519]' : 'bg-white/15 text-white'}`}
                >
                  {previewAsGroom ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {previewAsGroom ? 'Viewing as Rahul (Redacted)' : 'Preview as Guest of Honour'}
                </button>
              )}
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}#/circle?invite=${detail.group.invite_code}`).catch(() => {});
                  showToast('Secure invite link copied!');
                }}
                className="px-4 py-2 rounded-full bg-white text-[#491039] text-xs font-bold inline-flex items-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5" /> Invite Link
              </button>
            </div>
          </div>

          {detail.surprise_redacted && (
            <div className="p-3.5 rounded-2xl bg-[#FFF9F2] border border-[#D4AF77] text-xs font-semibold text-[#491039]">
              Backend Privacy Active: Surprise polls, hidden yacht charter, and secret announcements were stripped server-side for the Guest of Honour view!
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Contribution Calculator */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#491039]/10 shadow-card space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-[#222222] flex items-center gap-1.5"><DollarSign className="w-5 h-5 text-[#FF485B]" /> Contribution & Split Tracker</h3>
                  <p className="text-xs text-[#68606E] tabular-nums">
                    Target: <strong>₹{detail.contributions.total.toLocaleString('en-IN')}</strong> • Reconciled sum: <strong>₹{detail.contributions.total_assigned.toLocaleString('en-IN')}</strong> ({detail.contributions.reconciled ? 'Exact match ✓' : 'Mismatch'})
                  </p>
                </div>
                <select value={detail.group.sponsorship_mode} onChange={(e) => setSponsorMode(e.target.value)} className="px-3 py-1.5 rounded-xl bg-[#FFF9F2] border border-[#491039]/15 text-xs font-bold">
                  <option value="equal">Equal Split</option>
                  <option value="sponsor_groom">Sponsor the Groom (₹0)</option>
                  <option value="sponsor_bride">Sponsor the Bride (₹0)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center text-xs tabular-nums">
                <div className="p-3 rounded-2xl bg-[#FFF9F2]"><div className="text-[#68606E]">Total Pool</div><div className="font-extrabold text-base text-[#491039]">₹{detail.contributions.total.toLocaleString('en-IN')}</div></div>
                <div className="p-3 rounded-2xl bg-[#ECFDF5]"><div className="text-[#15803D]">Collected</div><div className="font-extrabold text-base text-[#15803D]">₹{detail.contributions.total_paid.toLocaleString('en-IN')}</div></div>
                <div className="p-3 rounded-2xl bg-[#FFF1F2]"><div className="text-[#C41D31]">Outstanding</div><div className="font-extrabold text-base text-[#C41D31]">₹{detail.contributions.total_outstanding.toLocaleString('en-IN')}</div></div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-[10px] uppercase text-[#68606E] border-b border-gray-100">
                    <tr><th className="py-2">Member</th><th className="py-2">Role</th><th className="py-2 text-right">Share</th><th className="py-2 text-right">Paid</th><th className="py-2 text-right">Status / Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 tabular-nums">
                    {detail.members.map((m: any) => (
                      <tr key={m.id}>
                        <td className="py-2.5 font-bold text-[#222222]">{m.name}</td>
                        <td className="py-2.5 capitalize text-[#68606E]">{m.role.replace(/_/g, ' ')}</td>
                        <td className="py-2.5 text-right font-bold">₹{m.expected_share.toLocaleString('en-IN')}</td>
                        <td className="py-2.5 text-right text-[#15803D]">₹{m.amount_paid.toLocaleString('en-IN')}</td>
                        <td className="py-2.5 text-right">
                          {m.status === 'SPONSORED' ? (
                            <span className="px-2 py-0.5 rounded-full bg-[#FBF3F8] text-[#491039] text-[10px] font-bold">Sponsored</span>
                          ) : m.status === 'PAID' ? (
                            <span className="inline-flex items-center gap-1 text-[#15803D] font-bold text-[10px]"><CheckCircle2 className="w-3.5 h-3.5" /> Paid</span>
                          ) : (
                            <button onClick={() => recordPay(m.id, m.outstanding)} className="px-2.5 py-1 rounded-full bg-[#491039] text-white text-[10px] font-bold">
                              Pay ₹{m.outstanding.toLocaleString('en-IN')}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <form onSubmit={addMember} className="flex gap-2 pt-2 border-t border-gray-100">
                <input value={newMember} onChange={(e) => setNewMember(e.target.value)} placeholder="Add friend name to recalculate split..." className="flex-1 px-3.5 py-2 rounded-full bg-[#FFF9F2] border border-[#491039]/15 text-xs" />
                <button type="submit" className="px-4 py-2 rounded-full bg-[#FF485B] text-white text-xs font-bold">Add Friend</button>
              </form>
            </div>

            {/* Right: Polls, Shortlist, Announcements */}
            <div className="lg:col-span-5 space-y-4">
              {/* Polls */}
              <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 shadow-soft space-y-3">
                <h3 className="text-base font-extrabold text-[#222222] flex items-center gap-1.5"><Vote className="w-4 h-4 text-[#FF485B]" /> Group Polls</h3>
                {detail.polls.map((poll: any) => (
                  <div key={poll.id} className="p-3.5 rounded-2xl bg-[#FFF9F2] space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span>{poll.question}</span>
                      {poll.hidden_in_surprise === 1 && <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#D4AF77] text-[#210519]">HIDDEN</span>}
                    </div>
                    <div className="space-y-1.5">
                      {poll.options.map((opt: any) => {
                        const pct = poll.total_votes > 0 ? Math.round((opt.votes / poll.total_votes) * 100) : 0;
                        return (
                          <button key={opt.id} onClick={() => vote(poll.id, opt.id)} className="w-full relative overflow-hidden rounded-xl bg-white border border-[#491039]/10 p-2 text-left text-xs font-semibold flex justify-between hover:border-[#FF485B]">
                            <span className="absolute inset-y-0 left-0 bg-[#FBF3F8]" style={{ width: `${pct}%` }} />
                            <span className="relative">{opt.label}</span>
                            <span className="relative text-[#491039] font-bold tabular-nums">{opt.votes} ({pct}%)</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Shortlist */}
              <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 shadow-soft space-y-3">
                <h3 className="text-base font-extrabold text-[#222222] flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-[#FF485B]" /> Shared Shortlist</h3>
                {detail.items.map((it: any) => (
                  <button key={it.id} onClick={() => it.item_id && navigate('package-details', { id: it.item_id })} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#FFF9F2] text-left">
                    <img src={it.image} alt={it.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#222222] truncate">{it.title}</div>
                      <div className="text-[11px] text-[#491039] font-bold tabular-nums">₹{Number(it.price).toLocaleString('en-IN')} {it.hidden_in_surprise === 1 && <span className="ml-1 text-[9px] text-[#B45309]">• Surprise</span>}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Announcements */}
              <div className="bg-white rounded-3xl p-5 border border-[#491039]/10 shadow-soft space-y-2">
                <h3 className="text-base font-extrabold text-[#222222]">Announcements</h3>
                {detail.announcements.map((a: any) => (
                  <div key={a.id} className="p-3 rounded-xl bg-[#FFF9F2] text-xs">
                    <span className="font-bold text-[#491039]">{a.author_name}:</span> {a.message}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
