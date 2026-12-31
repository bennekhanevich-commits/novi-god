// Every word on the buttons and screens, in three languages.
const NG = {};
NG.text = {
en:{dir:'ltr',name:'English',title:'Novi God',sub:'12 questions before midnight',play:'Play',p1:'1 player',p2:'2 players',timer:'Timer',on:'on',off:'off',sound:'Sound',best:'Best score: {0}',
 left:'Real midnight in',now:'It is the New Year!',q:'Question {0} of 12',turn:'Player {0}',pts:'{0} points',half:'Ded Moroz removes 2',ice:'Snegurochka stops time',
 right:['Correct!','Exactly!','Well done!'],wrong:'Not this time',late:'Time is up',cat:'The cat knocked one off!',ans:'Answer: {0}',next:'Next',fin:'To midnight!',
 end:'Happy New Year!',got:'You got {0} of 12 right.',won:'Player {0} wins, {1} to {2}.',tie:'A draw, {0} points each.',rec:'New best score!',miss:'Worth remembering',again:'New questions',menu:'Menu',tap:'Tap the sky for fireworks',see:'See the results',quit:'Leave the game?',yes:'Leave',no:'Keep playing'},
he:{dir:'rtl',name:'עברית',title:'נובי גוד',sub:'12 שאלות לפני חצות',play:'לשחק',p1:'שחקן אחד',p2:'שני שחקנים',timer:'שעון עצר',on:'פועל',off:'כבוי',sound:'צליל',best:'שיא: {0}',
 left:'חצות האמיתית בעוד',now:'השנה החדשה כבר כאן!',q:'שאלה {0} מתוך 12',turn:'שחקן {0}',pts:'{0} נקודות',half:'דד מורוז מוריד 2',ice:'סנגורוצ׳קה עוצרת זמן',
 right:['נכון!','בדיוק!','כל הכבוד!'],wrong:'לא הפעם',late:'נגמר הזמן',cat:'החתול הפיל קישוט!',ans:'התשובה: {0}',next:'הבא',fin:'אל חצות!',
 end:'שנה טובה!',got:'עניתם נכון על {0} מתוך 12.',won:'שחקן {0} ניצח, {1} מול {2}.',tie:'תיקו, {0} נקודות לכל אחד.',rec:'שיא חדש!',miss:'כדאי לזכור',again:'שאלות חדשות',menu:'תפריט',tap:'הקישו על השמיים לזיקוקים',see:'לתוצאות',quit:'לצאת מהמשחק?',yes:'לצאת',no:'להמשיך לשחק'},
ru:{dir:'ltr',name:'Русский',title:'Новый год',sub:'12 вопросов до полуночи',play:'Играть',p1:'1 игрок',p2:'2 игрока',timer:'Таймер',on:'есть',off:'нет',sound:'Звук',best:'Рекорд: {0}',
 left:'До настоящей полуночи',now:'Новый год наступил!',q:'Вопрос {0} из 12',turn:'Игрок {0}',pts:'Очки: {0}',half:'Дед Мороз уберёт 2',ice:'Снегурочка остановит время',
 right:['Верно!','Точно!','Молодец!'],wrong:'Не в этот раз',late:'Время вышло',cat:'Кот сбил игрушку!',ans:'Ответ: {0}',next:'Дальше',fin:'К полуночи!',
 end:'С Новым годом!',got:'Верных ответов: {0} из 12.',won:'Победил игрок {0}, {1} : {2}.',tie:'Ничья, по {0}.',rec:'Новый рекорд!',miss:'Стоит запомнить',again:'Новые вопросы',menu:'Меню',tap:'Нажимайте на небо: будет салют',see:'Результаты',quit:'Выйти из игры?',yes:'Выйти',no:'Играть дальше'}
};
NG.lang='en';
NG.t=(k,...a)=>{const s=NG.text[NG.lang][k];return typeof s==='string'?s.replace(/\{(\d)\}/g,(_,i)=>a[i]):s};
