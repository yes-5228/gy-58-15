import { CreditCard } from 'lucide-react'

export function BookingForm({ members, selectedSlot, contactName, memberId, onContactName, onMemberId, onSubmit }) {
  const member = members.find((item) => item.id === Number(memberId))

  const originalAmount = selectedSlot ? selectedSlot.price : 0
  const discountRate = member ? member.discount_rate : 1
  const discountAmount = selectedSlot && member ? originalAmount * (1 - discountRate) : 0
  const payableAmount = selectedSlot && member ? originalAmount * discountRate : 0
  const discountSource = member ? `${member.level}会员 · ${(discountRate * 10).toFixed(1)}折` : ''

  return (
    <section className="panel booking-panel">
      <div className="section-title">
        <CreditCard size={18} />
        <h2>在线预约与费用结算</h2>
      </div>
      <form onSubmit={onSubmit} className="form-grid">
        <label>
          预约人
          <input value={contactName} onChange={(event) => onContactName(event.target.value)} placeholder="输入姓名" />
        </label>
        <label>
          会员折扣
          <select value={memberId} onChange={(event) => onMemberId(event.target.value)}>
            {members.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} · {item.level} · {(item.discount_rate * 10).toFixed(1)}折
              </option>
            ))}
          </select>
        </label>
        <div className="settlement-box">
          <div className="settlement-row">
            <span>当前时段</span>
            <strong>{selectedSlot ? selectedSlot.label : '请选择可预约时段'}</strong>
          </div>
          <div className="settlement-row original">
            <span>原价</span>
            <strong>¥{originalAmount.toFixed(2)}</strong>
          </div>
          {discountAmount > 0 && (
            <div className="settlement-row discount">
              <span>优惠折扣（{discountSource}）</span>
              <strong>-¥{discountAmount.toFixed(2)}</strong>
            </div>
          )}
          <div className="settlement-row payable">
            <span>应付金额</span>
            <strong>¥{payableAmount.toFixed(2)}</strong>
          </div>
        </div>
        <button className="primary-action" type="submit" disabled={!selectedSlot || !contactName.trim()}>
          提交预约
        </button>
      </form>
    </section>
  )
}
