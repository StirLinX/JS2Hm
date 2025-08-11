let year = prompt("Введите свой возраст в цифрах");
if (year >= 0 && year <= 18) {
    alert('Вы еще молоды, Вам нужно учиться');
} else if (year > 18 && year <= 50) {
    alert("Вам нужно работать");
} else if (year > 50 && year <= 59) {
    alert('Вам скоро на пенсию');
} else if (year > 59 && year <= 100) {
    alert('Вы пенсионер');
} else {
    alert('Что-то пошло не так');
}




let time = Number(prompt("Введите время в цифрах"));
switch (time) {
    case 0:
        alert('Полночь');
        break;
    case 1:
        alert('1 час ночи');
        break;
    case 2:
        alert('2 часа ночи');
        break;
    case 3:
        alert('3 часа ночи');
        break;
    case 4:
        alert('4 часа ночи');
        break;
    case 5:
        alert('5 часов ночи');
        break;
    case 6:
        alert('6 часов ночи');
        break;  
    case 7:
        alert('7 часов утра');
        break;
    case 8:
        alert('8 часов утра');
        break;
    case 9:
        alert('9 часов утра');
        break;
    case 10:
        alert('10 часов утра');
        break;  
    case 11:
        alert('10 часов утра');
        break;
    case 12:
        alert('12 часов дня');
        break;
    case 13:
        alert('1 час дня');
        break;
    case 14:
        alert('2 часа дня');
        break;
    case 15:
        alert('3 часа дня');
        break;
    case 16:
        alert('4 часа дня');
        break;
    case 17:
        alert('5 часов дня');
        break;  
    case 18:
        alert('6 часов вечера');
        break;
    case 19:
        alert('7 часов вечера');
        break;
    case 20:
        alert('8 часов вечера');
        break;
    case 21:
        alert('9 часов вечера');
        break;
    case 22:
        alert('10 часов вечера');
        break;
    case 23:
        alert('11 часов вечера');
        break;  
    default:
        alert('Некорректное время');
}

    
let one = Number(prompt("Введите первое число"));
let two = Number(prompt("Введите второе число"));
let tree = Number(prompt("Введите третье число"));
let mid;

if ((one > two && one < tree) || (one < two && one > tree)) {
    mid = one;
} else if ((two > one && two < tree) || (two < one && two > tree)) {
    mid = two;
} else {
    mid = tree;
}

alert("Среднее число: " + mid);
