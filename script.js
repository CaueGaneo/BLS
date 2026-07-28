document.querySelectorAll('#ranking-table tbody tr').forEach(row => {
    row.addEventListener('click', () => {
        document.querySelectorAll('#ranking-table tbody tr').forEach(r => {
            r.classList.remove('selected');
        });
        row.classList.add('selected');
    });
});

const style = document.createElement('style');
style.textContent = `
    #ranking-table tbody tr.selected {
        background: rgba(0, 180, 255, 0.12) !important;
        outline: 1px solid rgba(0, 180, 255, 0.3);
    }
`;
document.head.appendChild(style);