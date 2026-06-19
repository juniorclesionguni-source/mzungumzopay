interface SkeletonProps {
  width?: string
  height?: string
  borderRadius?: string
  style?: React.CSSProperties
}

export function Skeleton({ width = '100%', height = '16px', borderRadius = '8px', style }: SkeletonProps) {
  return <div className="skeleton" style={{ width, height, borderRadius, ...style }} />
}

export function SkeletonBalanceCard() {
  return (
    <div className="balance-card" style={{ gap: 12, display: 'flex', flexDirection: 'column' }}>
      <Skeleton width="120px" height="14px" />
      <Skeleton width="200px" height="36px" borderRadius="10px" />
      <div style={{ display: 'flex', gap: 8 }}>
        <Skeleton width="52px" height="28px" borderRadius="999px" />
        <Skeleton width="52px" height="28px" borderRadius="999px" />
        <Skeleton width="52px" height="28px" borderRadius="999px" />
      </div>
    </div>
  )
}

export function SkeletonTxRow() {
  return (
    <div className="tx-row">
      <Skeleton width="40px" height="40px" borderRadius="12px" style={{ flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Skeleton width="60%" height="14px" />
        <Skeleton width="40%" height="12px" />
      </div>
      <Skeleton width="80px" height="14px" />
    </div>
  )
}
