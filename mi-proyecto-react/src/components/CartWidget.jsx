
export function CartWidget() {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            padding: '4px 8px',
            border: '1px solid #ddd',
            borderRadius: '8px'
        }}>
            <span>🛒</span>
            <span>0</span>
        </div>
    );
}

