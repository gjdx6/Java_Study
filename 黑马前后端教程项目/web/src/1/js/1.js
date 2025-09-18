import { printLog } from './utils.js';

//        鼠标移入时间绑定事件
document.querySelector('.btn').addEventListener('click', () => {
    printLog('You clicked me!');
});