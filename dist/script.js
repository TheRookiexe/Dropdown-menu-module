export default function dropdownMenu(buttonText, items = []) {
    const container = document.createElement('div');
    container.classList.add('dropdown');

    const dropdownBtn = document.createElement('button');
    dropdownBtn.classList.add('dropbtn');
    dropdownBtn.textContent = buttonText;

    const content = document.createElement('div');
    content.classList.add('dropdown-content');

    items.forEach((item) => {
        const option = document.createElement('a');
        option.textContent = item.label;
        option.href = item.href || "#";
        content.appendChild(option);
    });

    dropdownBtn.addEventListener('click', () => {
        content.classList.toggle("show");
    });

    document.addEventListener("click", () => {
    content.classList.remove("show");
    });

    container.appendChild(dropdownBtn);
    container.appendChild(content);

    return container;
}

const style = document.createElement("style");
style.textContent = `
.dropdown {
    position: relative;
    display: inline-block;
    font-family: system-ui, sans-serif;
}

.dropbtn {
    background-color: #2563eb;
    color: white;
    width: 100px;
    padding: 8px 14px;
    font-size: 14px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.15s ease;
}

.dropbtn:hover {
    background-color: #1e4ed8;
    transform: translateY(-1px);
}

.dropdown-content {
    display: none;
    position: absolute;
    top: 110%;
    left: 0;
    min-width: 160px;
    background-color: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    overflow: hidden;
    z-index: 10;
}

.dropdown-content a {
    display: block;
    padding: 10px 14px;
    color: #374151;
    text-decoration: none;
    font-size: 14px;
    transition: background-color 0.15s ease;
}

.dropdown-content a:hover {
    background-color: #f3f4f6;
}

.show {
    display: block;
}
`;
document.head.appendChild(style);

