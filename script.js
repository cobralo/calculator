body {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    background-color: #f0f0f0;
    font-family: Arial, Helvetica, sans-serif;
    transition: background-color 0.5s; /* Плавная смена фона */
}

.calculator {
    background-color: #333;
    padding: 20px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.result {
    width: 100%;
    height: 60px;
    background: rgb(73, 73, 73);
    color: white;
    font-size: 2rem;
    text-align: right;
    padding: 10px;
    box-sizing: border-box;
    border-radius: 10px;
    margin-bottom: 15px;
    overflow-x: auto;
    transition: background-color 0.5s; /* Плавная смена цвета экрана */
}

.buttons-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.my-btn {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: none;
    background: #515151;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    user-select: none;
    transition: 0.2s;
}

.my-btn:hover {
    background: darkgray;
}

.my-btn:active {
    filter: brightness(130%);
}

.my-btn.primary {
    background: #ff9801;
}

.my-btn.secondary {
    background: #a6a6a6;
    color: black;
}

.my-btn.execute {
    border-radius: 30px; /* Кнопка равно шире и овальнее */
}

.color-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
}

.small-btn {
    width: 48%;
    height: 40px;
    border-radius: 10px;
    font-size: 0.9rem;
    background: #607d8b;
}