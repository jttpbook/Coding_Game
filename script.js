// Game State
let gameState = {
    currentGame: null,
    difficulty: null,
    questionCount: 5,
    currentQuestion: 0,
    questions: [],
    answers: [],
    score: 0,
    speedScore: 0,
    typingDifficulty: null,
    typingQuestionCount: 5,
    userCodes: []
};

// Speed Quiz State
let speedState = {
    phase: 'read',
    timeLeft: 5,
    answerLocked: false,
    timer: null,
    answerTime: 0
};

// Question Banks
const beginnerQuestions = [
    // Type 1: Show code, guess output
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 10;\nint b = 3;\nprintf("%d", a + b);`,
        options: ['13', '7', '30', '103'],
        correct: 0,
        explanation: 'a + b = 10 + 3 = 13'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int x = 20;\nint y = 5;\nprintf("%d", x - y);`,
        options: ['25', '15', '4', '100'],
        correct: 1,
        explanation: 'x - y = 20 - 5 = 15'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 6;\nint b = 4;\nprintf("%d", a * b);`,
        options: ['10', '2', '24', '64'],
        correct: 2,
        explanation: 'a * b = 6 × 4 = 24'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int x = 15;\nint y = 3;\nprintf("%d", x / y);`,
        options: ['5', '45', '12', '18'],
        correct: 0,
        explanation: 'x / y = 15 ÷ 3 = 5'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 17;\nint b = 5;\nprintf("%d", a % b);`,
        options: ['3', '2', '12', '85'],
        correct: 1,
        explanation: 'a % b = 17 mod 5 = 2 (17 ÷ 5 = 3 เศษ 2)'
    },
    // Type 2: Show output, choose correct code
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 8?',
        options: [
            'printf("%d", 2 + 6);',
            'printf("%d", 10 - 3);',
            'printf("%d", 4 * 3);',
            'printf("%d", 20 / 3);'
        ],
        correct: 0,
        explanation: '2 + 6 = 8'
    },
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 12?',
        options: [
            'printf("%d", 5 + 5);',
            'printf("%d", 20 - 8);',
            'printf("%d", 4 * 4);',
            'printf("%d", 15 / 2);'
        ],
        correct: 1,
        explanation: '20 - 8 = 12'
    },
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 0?',
        options: [
            'printf("%d", 10 % 5);',
            'printf("%d", 10 % 3);',
            'printf("%d", 10 % 7);',
            'printf("%d", 10 % 4);'
        ],
        correct: 0,
        explanation: '10 % 5 = 0 (10 หาร 5 ลงตัว ไม่มีเศษ)'
    },
    // Type 3: Fill in operator
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 15?',
        code: `int result = 10 ? 5;`,
        options: ['+', '-', '*', '/'],
        correct: 0,
        explanation: '10 + 5 = 15'
    },
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 6?',
        code: `int result = 18 ? 3;`,
        options: ['+', '-', '*', '/'],
        correct: 3,
        explanation: '18 / 3 = 6'
    },
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 20?',
        code: `int result = 4 ? 5;`,
        options: ['+', '-', '*', '/'],
        correct: 2,
        explanation: '4 × 5 = 20'
    },
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 7?',
        code: `int result = 12 ? 5;`,
        options: ['+', '-', '*', '%'],
        correct: 1,
        explanation: '12 - 5 = 7'
    },
    // Type 4: Calculate variable
    {
        type: 4,
        question: 'ค่าของตัวแปร x คือเท่าไร?',
        code: `int x = 100;\nx = x + 50;`,
        options: ['50', '100', '150', '200'],
        correct: 2,
        explanation: 'x เริ่มต้น = 100, x = 100 + 50 = 150'
    },
    {
        type: 4,
        question: 'ค่าของตัวแปร a คือเท่าไร?',
        code: `int a = 30;\na = a - 12;`,
        options: ['12', '18', '30', '42'],
        correct: 1,
        explanation: 'a เริ่มต้น = 30, a = 30 - 12 = 18'
    },
    {
        type: 4,
        question: 'ค่าของตัวแปร n คือเท่าไร?',
        code: `int n = 8;\nn = n * 3;`,
        options: ['11', '24', '5', '83'],
        correct: 1,
        explanation: 'n เริ่มต้น = 8, n = 8 × 3 = 24'
    },
    // Type 5: Mod questions
    {
        type: 5,
        question: '10 % 3 มีค่าเท่ากับเท่าไร?',
        options: ['1', '3', '0', '10'],
        correct: 0,
        explanation: '10 ÷ 3 = 3 เศษ 1 ดังนั้น 10 % 3 = 1'
    },
    {
        type: 5,
        question: '25 % 7 มีค่าเท่ากับเท่าไร?',
        options: ['3', '4', '5', '18'],
        correct: 1,
        explanation: '25 ÷ 7 = 3 เศษ 4 ดังนั้น 25 % 7 = 4'
    },
    {
        type: 5,
        question: '16 % 4 มีค่าเท่ากับเท่าไร?',
        options: ['0', '4', '12', '64'],
        correct: 0,
        explanation: '16 ÷ 4 = 4 ลงตัว ไม่มีเศษ ดังนั้น 16 % 4 = 0'
    },
    {
        type: 5,
        question: '9 % 2 มีค่าเท่ากับเท่าไร?',
        options: ['0', '1', '2', '4'],
        correct: 1,
        explanation: '9 ÷ 2 = 4 เศษ 1 ดังนั้น 9 % 2 = 1'
    },
    // Additional questions
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int num = 7;\nprintf("%d", num * 2 + 1);`,
        options: ['14', '15', '16', '21'],
        correct: 1,
        explanation: 'num * 2 + 1 = 7 × 2 + 1 = 14 + 1 = 15'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 5, b = 2;\nprintf("%d", a + b * 3);`,
        options: ['11', '21', '15', '23'],
        correct: 0,
        explanation: 'a + b * 3 = 5 + (2 × 3) = 5 + 6 = 11 (คูณก่อนบวก)'
    },
    {
        type: 4,
        question: 'ค่าของตัวแปร x คือเท่าไร?',
        code: `int x = 20;\nx = x / 4;`,
        options: ['4', '5', '16', '80'],
        correct: 1,
        explanation: 'x = 20 / 4 = 5'
    },
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 1?',
        code: `int result = 7 ? 2;`,
        options: ['+', '-', '*', '%'],
        correct: 3,
        explanation: '7 % 2 = 1 (7 ÷ 2 = 3 เศษ 1)'
    }
];

const intermediateQuestions = [
    // Type 1: Complex code output
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 10, b = 3, c = 2;\nprintf("%d", a + b * c);`,
        options: ['16', '26', '60', '32'],
        correct: 0,
        explanation: 'a + b * c = 10 + (3 × 2) = 10 + 6 = 16 (คูณก่อนบวก)'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int x = 15, y = 4;\nprintf("%d", x / y + x % y);`,
        options: ['3', '6', '7', '19'],
        correct: 1,
        explanation: 'x/y + x%y = 15/4 + 15%4 = 3 + 3 = 6'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 100;\na = a - a / 10;`,
        options: ['90', '10', '0', '100'],
        correct: 0,
        explanation: 'a = 100 - 100/10 = 100 - 10 = 90'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int x = 7, y = 3;\nprintf("%d", (x + y) * (x - y));`,
        options: ['4', '10', '40', '21'],
        correct: 2,
        explanation: '(x+y) × (x-y) = (7+3) × (7-3) = 10 × 4 = 40'
    },
    // Type 2: Choose correct code for complex output
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 25?',
        options: [
            'printf("%d", 5 * 5);',
            'printf("%d", 30 - 10);',
            'printf("%d", 50 / 3);',
            'printf("%d", 20 + 10);'
        ],
        correct: 0,
        explanation: '5 × 5 = 25'
    },
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 2?',
        options: [
            'printf("%d", 8 / 3);',
            'printf("%d", 8 % 3);',
            'printf("%d", 8 - 5);',
            'printf("%d", 8 % 2);'
        ],
        correct: 1,
        explanation: '8 % 3 = 2 (8 ÷ 3 = 2 เศษ 2)'
    },
    // Type 3: Fill operator (complex)
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 3?',
        code: `int result = 23 ? 10;`,
        options: ['+', '-', '/', '%'],
        correct: 3,
        explanation: '23 % 10 = 3 (23 ÷ 10 = 2 เศษ 3)'
    },
    {
        type: 3,
        question: 'เครื่องหมายใดทำให้ผลลัพธ์เป็น 0?',
        code: `int result = 12 ? 4;`,
        options: ['+', '-', '*', '%'],
        correct: 3,
        explanation: '12 % 4 = 0 (12 ÷ 4 ลงตัว)'
    },
    // Type 4: Complex calculations
    {
        type: 4,
        question: 'ค่าสุดท้ายของตัวแปร x คือเท่าไร?',
        code: `int x = 50;\nx = x - x * 20 / 100;`,
        options: ['30', '40', '10', '50'],
        correct: 1,
        explanation: 'x = 50 - (50×20/100) = 50 - 10 = 40 (ลดลง 20%)'
    },
    {
        type: 4,
        question: 'ค่าสุดท้ายของตัวแปร price คือเท่าไร?',
        code: `int price = 200;\nprice = price + price * 10 / 100;`,
        options: ['210', '220', '180', '200'],
        correct: 1,
        explanation: 'price = 200 + (200×10/100) = 200 + 20 = 220 (เพิ่มขึ้น 10%)'
    },
    {
        type: 4,
        question: 'ค่าของตัวแปร result คือเท่าไร?',
        code: `int a = 5, b = 3;\nint result = a * b + a / b;`,
        options: ['15', '16', '17', '18'],
        correct: 1,
        explanation: 'result = 5×3 + 5/3 = 15 + 1 = 16'
    },
    // Type 5: Complex mod questions
    {
        type: 5,
        question: '123 % 10 มีค่าเท่ากับเท่าไร?',
        options: ['3', '12', '23', '1'],
        correct: 0,
        explanation: '123 % 10 = 3 (เป็นการหาเลขหลักหน่วย)'
    },
    {
        type: 5,
        question: '47 % 5 มีค่าเท่ากับเท่าไร?',
        options: ['2', '9', '0', '7'],
        correct: 0,
        explanation: '47 ÷ 5 = 9 เศษ 2 ดังนั้น 47 % 5 = 2'
    },
    {
        type: 5,
        question: '100 % 7 มีค่าเท่ากับเท่าไร?',
        options: ['0', '2', '14', '7'],
        correct: 1,
        explanation: '100 ÷ 7 = 14 เศษ 2 ดังนั้น 100 % 7 = 2'
    },
    // Additional intermediate questions
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 8, b = 5;\nprintf("%d", a * b - a - b);`,
        options: ['27', '3', '40', '35'],
        correct: 0,
        explanation: 'a×b - a - b = 8×5 - 8 - 5 = 40 - 8 - 5 = 27'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int n = 17;\nprintf("%d", n / 5 * 5 + n % 5);`,
        options: ['15', '17', '20', '2'],
        correct: 1,
        explanation: 'n/5*5 + n%5 = 3×5 + 2 = 15 + 2 = 17'
    },
    {
        type: 4,
        question: 'ค่าสุดท้ายของตัวแปร n คือเท่าไร?',
        code: `int n = 10;\nn = n + n;\nn = n - 5;`,
        options: ['15', '20', '5', '25'],
        correct: 0,
        explanation: 'n = 10+10 = 20, n = 20-5 = 15'
    },
    {
        type: 4,
        question: 'ค่าสุดท้ายของตัวแปร x คือเท่าไร?',
        code: `int x = 3;\nx = x * x * x;`,
        options: ['9', '27', '81', '6'],
        correct: 1,
        explanation: 'x = 3×3×3 = 27 (3 ยกกำลัง 3)'
    },
    {
        type: 2,
        question: 'โค้ดใดที่ให้ผลลัพธ์เป็น 5?',
        options: [
            'printf("%d", 25 % 10);',
            'printf("%d", 25 / 10);',
            'printf("%d", 25 - 10);',
            'printf("%d", 25 % 20);'
        ],
        correct: 3,
        explanation: '25 % 20 = 5 (25 ÷ 20 = 1 เศษ 5)'
    },
    {
        type: 1,
        question: 'โค้ดนี้จะแสดงผลลัพธ์อะไร?',
        code: `int a = 12, b = 5, c = 3;\nprintf("%d", a - b + c * 2);`,
        options: ['13', '11', '20', '9'],
        correct: 0,
        explanation: 'a - b + c×2 = 12 - 5 + 3×2 = 12 - 5 + 6 = 13'
    }
];

// Typing Challenge Questions
const typingBeginnerQuestions = [
    // Fix code questions
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง (พิมพ์ Hello)',
        wrongCode: 'print("Hello")',
        answer: 'printf("Hello");',
        acceptedAnswers: ['printf("Hello");', 'printf("Hello") ;'],
        explanation: 'ในภาษา C ใช้ฟังก์ชัน printf() สำหรับแสดงผล ไม่ใช่ print() และต้องมี ; ปิดท้ายคำสั่ง'
    },
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง',
        wrongCode: 'int x = 5\nint y = 3;',
        answer: 'int x = 5;\nint y = 3;',
        acceptedAnswers: ['int x = 5;\nint y = 3;', 'int x=5;\nint y=3;'],
        explanation: 'ขาดเครื่องหมาย ; หลัง int x = 5'
    },
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง',
        wrongCode: 'printf("%d" 10);',
        answer: 'printf("%d", 10);',
        acceptedAnswers: ['printf("%d", 10);', 'printf("%d",10);'],
        explanation: 'ขาดเครื่องหมาย , (comma) ระหว่างพารามิเตอร์'
    },
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง',
        wrongCode: 'int age = 20\nprintf("%d", age);',
        answer: 'int age = 20;\nprintf("%d", age);',
        acceptedAnswers: ['int age = 20;\nprintf("%d", age);', 'int age=20;\nprintf("%d",age);'],
        explanation: 'ขาดเครื่องหมาย ; หลัง int age = 20'
    },
    // Write code questions
    {
        type: 'write',
        question: 'เขียนโค้ดประกาศตัวแปร int ชื่อ age มีค่าเท่ากับ 20',
        answer: 'int age = 20;',
        acceptedAnswers: ['int age = 20;', 'int age=20;', 'int age =20;', 'int age= 20;'],
        explanation: 'การประกาศตัวแปร: ชนิดข้อมูล ชื่อตัวแปร = ค่า;'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดแสดงผลข้อความ "Hello World"',
        answer: 'printf("Hello World");',
        acceptedAnswers: ['printf("Hello World");', 'printf("Hello World") ;'],
        explanation: 'ใช้ฟังก์ชัน printf() สำหรับแสดงผล'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดประกาศตัวแปร float ชื่อ price มีค่า 99.99',
        answer: 'float price = 99.99;',
        acceptedAnswers: ['float price = 99.99;', 'float price=99.99;', 'float price =99.99;'],
        explanation: 'float ใช้สำหรับเก็บตัวเลขทศนิยม'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดแสดงผลตัวเลข 100',
        answer: 'printf("%d", 100);',
        acceptedAnswers: ['printf("%d", 100);', 'printf("%d",100);', 'printf("100");'],
        explanation: 'ใช้ %d สำหรับแสดงตัวเลขจำนวนเต็ม'
    },
    // Fill in questions
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: ___("Hello");',
        hint: 'ฟังก์ชันแสดงผล',
        answer: 'printf',
        acceptedAnswers: ['printf'],
        explanation: 'printf() คือฟังก์ชันมาตรฐานสำหรับแสดงผลในภาษา C'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: int x = 10__',
        hint: 'เครื่องหมายปิดท้ายคำสั่ง',
        answer: ';',
        acceptedAnswers: [';'],
        explanation: 'ทุกคำสั่งในภาษา C ต้องลงท้ายด้วย ;'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: ___ age = 25;',
        hint: 'ชนิดข้อมูลสำหรับจำนวนเต็ม',
        answer: 'int',
        acceptedAnswers: ['int'],
        explanation: 'int คือชนิดข้อมูลสำหรับจำนวนเต็ม (integer)'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: printf("___", x);',
        hint: 'รูปแบบสำหรับแสดงจำนวนเต็ม',
        answer: '%d',
        acceptedAnswers: ['%d'],
        explanation: '%d ใช้สำหรับแสดงตัวเลขจำนวนเต็ม (decimal)'
    }
];

const typingIntermediateQuestions = [
    // Fix code questions
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง (if statement)',
        wrongCode: 'if x > 10 { printf("Big"); }',
        answer: 'if (x > 10) { printf("Big"); }',
        acceptedAnswers: ['if (x > 10) { printf("Big"); }', 'if(x > 10) { printf("Big"); }', 'if (x > 10) {printf("Big");}', 'if(x>10){printf("Big");}'],
        explanation: 'เงื่อนไขใน if ต้องอยู่ในวงเล็บ ()'
    },
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง',
        wrongCode: 'int a = 10, b = 5, c = 3;\nint result = a + b * c\nprintf("%d", result);',
        answer: 'int a = 10, b = 5, c = 3;\nint result = a + b * c;\nprintf("%d", result);',
        acceptedAnswers: ['int a = 10, b = 5, c = 3;\nint result = a + b * c;\nprintf("%d", result);', 'int a=10,b=5,c=3;\nint result=a+b*c;\nprintf("%d",result);'],
        explanation: 'ขาดเครื่องหมาย ; หลัง int result = a + b * c'
    },
    {
        type: 'fix',
        question: 'แก้ไขโค้ดนี้ให้ถูกต้อง',
        wrongCode: 'int price = 100;\nprice = price + price * 10 / 100\nprintf("%d", price);',
        answer: 'int price = 100;\nprice = price + price * 10 / 100;\nprintf("%d", price);',
        acceptedAnswers: ['int price = 100;\nprice = price + price * 10 / 100;\nprintf("%d", price);', 'int price=100;\nprice=price+price*10/100;\nprintf("%d",price);'],
        explanation: 'ขาดเครื่องหมาย ; หลังบรรทัดที่ 2'
    },
    // Write code questions
    {
        type: 'write',
        question: 'เขียนโค้ดที่คำนวณราคาหลังเพิ่ม 10% โดยราคาเริ่มต้น 200 บาท',
        answer: 'int price = 200;\nprice = price + price * 10 / 100;\nprintf("%d", price);',
        acceptedAnswers: [
            'int price = 200;\nprice = price + price * 10 / 100;\nprintf("%d", price);',
            'int price = 200;\nint result = price + price * 10 / 100;\nprintf("%d", result);',
            'printf("%d", 200 + 200 * 10 / 100);'
        ],
        explanation: 'คำนวณ 10% ของราคา แล้วบวกเข้ากับราคาเดิม: price + (price * 10 / 100)'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดที่คำนวณค่าเฉลี่ยของ 10, 20, 30',
        answer: 'int sum = 10 + 20 + 30;\nint avg = sum / 3;\nprintf("%d", avg);',
        acceptedAnswers: [
            'int sum = 10 + 20 + 30;\nint avg = sum / 3;\nprintf("%d", avg);',
            'int avg = (10 + 20 + 30) / 3;\nprintf("%d", avg);',
            'printf("%d", (10 + 20 + 30) / 3);'
        ],
        explanation: 'หาผลรวมแล้วหารด้วยจำนวน: (10 + 20 + 30) / 3'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดที่หาเลขหลักหน่วยของ 157',
        answer: 'int num = 157;\nint unit = num % 10;\nprintf("%d", unit);',
        acceptedAnswers: [
            'int num = 157;\nint unit = num % 10;\nprintf("%d", unit);',
            'printf("%d", 157 % 10);',
            'int result = 157 % 10;\nprintf("%d", result);'
        ],
        explanation: 'ใช้ mod 10 เพื่อหาเลขหลักหน่วย'
    },
    {
        type: 'write',
        question: 'เขียนโค้ดคำนวณพื้นที่สี่เหลี่ยม กว้าง 8 ยาว 5',
        answer: 'int width = 8;\nint height = 5;\nint area = width * height;\nprintf("%d", area);',
        acceptedAnswers: [
            'int width = 8;\nint height = 5;\nint area = width * height;\nprintf("%d", area);',
            'int area = 8 * 5;\nprintf("%d", area);',
            'printf("%d", 8 * 5);'
        ],
        explanation: 'พื้นที่ = กว้าง × ยาว'
    },
    // Fill in questions
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: if (age ___ 18) { printf("Adult"); }',
        hint: 'เครื่องหมายเปรียบเทียบ มากกว่าหรือเท่ากับ',
        answer: '>=',
        acceptedAnswers: ['>='],
        explanation: '>= คือ greater than or equal to (มากกว่าหรือเท่ากับ)'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดให้สมบูรณ์เพื่อคำนวณส่วนลด 20% จากราคา 500 บาท: int discount = price * ___ / ___;',
        hint: 'ส่วนลด 20 เปอร์เซ็นต์',
        answer: '20 / 100',
        acceptedAnswers: ['20 / 100', '20/100'],
        explanation: 'ส่วนลด 20% คำนวณจาก price * 20 / 100'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: ___ price = 99.99;',
        hint: 'ชนิดข้อมูลสำหรับทศนิยม',
        answer: 'float',
        acceptedAnswers: ['float'],
        explanation: 'float ใช้สำหรับเก็บตัวเลขทศนิยม'
    },
    {
        type: 'fill',
        question: 'เติมโค้ดที่หายไป: printf("___", price); // สำหรับแสดง float',
        hint: 'รูปแบบสำหรับแสดงทศนิยม',
        answer: '%f',
        acceptedAnswers: ['%f'],
        explanation: '%f ใช้สำหรับแสดงตัวเลขทศนิยม (float)'
    }
];

// Speed Quiz Questions (simple and quick)
const speedQuestions = [
    { question: '5 + 3 = ?', code: 'printf("%d", 5 + 3);', options: ['8', '2', '15', '53'], correct: 0, explanation: '5 + 3 = 8' },
    { question: '10 - 4 = ?', code: 'printf("%d", 10 - 4);', options: ['14', '6', '40', '2'], correct: 1, explanation: '10 - 4 = 6' },
    { question: '3 * 4 = ?', code: 'printf("%d", 3 * 4);', options: ['7', '1', '12', '34'], correct: 2, explanation: '3 × 4 = 12' },
    { question: '20 / 5 = ?', code: 'printf("%d", 20 / 5);', options: ['4', '15', '25', '100'], correct: 0, explanation: '20 ÷ 5 = 4' },
    { question: '7 % 3 = ?', code: 'printf("%d", 7 % 3);', options: ['2', '1', '4', '21'], correct: 1, explanation: '7 ÷ 3 = 2 เศษ 1' },
    { question: '9 + 6 = ?', code: 'printf("%d", 9 + 6);', options: ['3', '54', '15', '96'], correct: 2, explanation: '9 + 6 = 15' },
    { question: '15 - 7 = ?', code: 'printf("%d", 15 - 7);', options: ['22', '8', '105', '2'], correct: 1, explanation: '15 - 7 = 8' },
    { question: '6 * 5 = ?', code: 'printf("%d", 6 * 5);', options: ['11', '1', '30', '65'], correct: 2, explanation: '6 × 5 = 30' },
    { question: '24 / 6 = ?', code: 'printf("%d", 24 / 6);', options: ['18', '30', '144', '4'], correct: 3, explanation: '24 ÷ 6 = 4' },
    { question: '10 % 4 = ?', code: 'printf("%d", 10 % 4);', options: ['2', '6', '40', '0'], correct: 0, explanation: '10 ÷ 4 = 2 เศษ 2' },
    { question: '8 + 7 = ?', code: 'printf("%d", 8 + 7);', options: ['1', '56', '15', '87'], correct: 2, explanation: '8 + 7 = 15' },
    { question: '20 - 11 = ?', code: 'printf("%d", 20 - 11);', options: ['31', '9', '220', '2'], correct: 1, explanation: '20 - 11 = 9' },
    { question: '4 * 7 = ?', code: 'printf("%d", 4 * 7);', options: ['11', '28', '3', '47'], correct: 1, explanation: '4 × 7 = 28' },
    { question: '36 / 9 = ?', code: 'printf("%d", 36 / 9);', options: ['4', '27', '45', '324'], correct: 0, explanation: '36 ÷ 9 = 4' },
    { question: '13 % 5 = ?', code: 'printf("%d", 13 % 5);', options: ['2', '3', '8', '65'], correct: 1, explanation: '13 ÷ 5 = 2 เศษ 3' },
    { question: '12 + 8 = ?', code: 'printf("%d", 12 + 8);', options: ['4', '96', '20', '128'], correct: 2, explanation: '12 + 8 = 20' },
    { question: '25 - 9 = ?', code: 'printf("%d", 25 - 9);', options: ['34', '16', '225', '2'], correct: 1, explanation: '25 - 9 = 16' },
    { question: '5 * 8 = ?', code: 'printf("%d", 5 * 8);', options: ['13', '3', '40', '58'], correct: 2, explanation: '5 × 8 = 40' },
    { question: '45 / 9 = ?', code: 'printf("%d", 45 / 9);', options: ['36', '54', '5', '405'], correct: 2, explanation: '45 ÷ 9 = 5' },
    { question: '17 % 6 = ?', code: 'printf("%d", 17 % 6);', options: ['2', '5', '11', '102'], correct: 1, explanation: '17 ÷ 6 = 2 เศษ 5' }
];

// Config
const defaultConfig = {
    app_title: 'C Programming Challenge'
};

let config = { ...defaultConfig };

// Initialize Element SDK
if (window.elementSdk) {
    window.elementSdk.init({
        defaultConfig,
        onConfigChange: async (newConfig) => {
            config = { ...defaultConfig, ...newConfig };
            updateUI();
        },
        mapToCapabilities: (cfg) => ({
            recolorables: [],
            borderables: [],
            fontEditable: undefined,
            fontSizeable: undefined
        }),
        mapToEditPanelValues: (cfg) => new Map([
            ['app_title', cfg.app_title || defaultConfig.app_title]
        ])
    });
}

function updateUI() {
    const titleEl = document.getElementById('app-title');
    if (titleEl) {
        titleEl.textContent = config.app_title || defaultConfig.app_title;
    }
}

// Screen Navigation
function showScreen(screenId) {
    const screens = ['main-menu', 'game-select', 'logic-setup', 'typing-setup', 'logic-game', 'typing-game', 'speed-game', 'results', 'howtoplay', 'creator'];
    screens.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

function showGameSelect() {
    showScreen('game-select');
}

function selectGame(game) {
    gameState.currentGame = game;
    if (game === 'logic') {
        showScreen('logic-setup');
        resetSetup();
    } else if (game === 'speed') {
        startSpeedGame();
    } else if (game === 'typing') {
        showScreen('typing-setup');
        resetTypingSetup();
    }
}

function resetTypingSetup() {
    gameState.typingDifficulty = null;
    gameState.typingQuestionCount = 5;
    document.getElementById('typing-diff-beginner').classList.remove('border-green-500');
    document.getElementById('typing-diff-intermediate').classList.remove('border-yellow-500');
    document.getElementById('typing-count-5').classList.remove('border-purple-500');
    document.getElementById('typing-count-10').classList.remove('border-purple-500');
    document.getElementById('start-typing-btn').disabled = true;
}

function setTypingDifficulty(diff) {
    gameState.typingDifficulty = diff;
    document.getElementById('typing-diff-beginner').classList.toggle('border-green-500', diff === 'beginner');
    document.getElementById('typing-diff-intermediate').classList.toggle('border-yellow-500', diff === 'intermediate');
    checkTypingStartButton();
}

function setTypingQuestionCount(count) {
    gameState.typingQuestionCount = count;
    document.getElementById('typing-count-5').classList.toggle('border-purple-500', count === 5);
    document.getElementById('typing-count-10').classList.toggle('border-purple-500', count === 10);
    checkTypingStartButton();
}

function checkTypingStartButton() {
    document.getElementById('start-typing-btn').disabled = !gameState.typingDifficulty;
}

// Typing Game Functions
function startTypingGame() {
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.answers = [];
    gameState.userCodes = [];

    const questionBank = gameState.typingDifficulty === 'beginner' ? typingBeginnerQuestions : typingIntermediateQuestions;
    gameState.questions = shuffleArray([...questionBank]).slice(0, gameState.typingQuestionCount);

    document.getElementById('typing-total-q').textContent = gameState.typingQuestionCount;
    showScreen('typing-game');
    renderTypingQuestion();
}

function renderTypingQuestion() {
    const q = gameState.questions[gameState.currentQuestion];
    const container = document.getElementById('typing-question-container');

    document.getElementById('typing-current-q').textContent = gameState.currentQuestion + 1;
    document.getElementById('typing-progress-bar').style.width = ((gameState.currentQuestion) / gameState.typingQuestionCount * 100) + '%';

    document.getElementById('code-input').value = '';
    document.getElementById('typing-feedback').classList.add('hidden');
    document.getElementById('check-btn').classList.remove('hidden');
    document.getElementById('typing-next-btn').classList.add('hidden');

    const typeLabels = {
        'fix': 'แก้ไขโค้ดที่ผิด',
        'write': 'เขียนโค้ดจากโจทย์',
        'fill': 'เติมโค้ดที่หายไป'
    };
    document.getElementById('typing-question-type').textContent = typeLabels[q.type] || '';

    let html = `<div class="mb-4"><h3 class="text-lg font-semibold text-white mb-4">${q.question}</h3>`;

    if (q.wrongCode) {
        html += `
          <div class="mb-4">
            <div class="text-sm text-red-400 mb-2 flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
              โค้ดที่มีข้อผิดพลาด
            </div>
            <div class="code-block p-4">
              <pre class="code-font text-red-400 text-sm whitespace-pre-wrap">${escapeHtml(q.wrongCode)}</pre>
            </div>
          </div>
        `;
    } else if (q.hint) {
        html += `
          <div class="mb-4 p-3 rounded bg-blue-900/30 border border-blue-700">
            <div class="text-blue-300 text-sm flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              ${q.hint}
            </div>
          </div>
        `;
    }

    html += `</div>`;
    container.innerHTML = html;
}

function normalizeCode(code) {
    return code
        .replace(/\s+/g, ' ')
        .replace(/\s*([;,{}()[\]])\s*/g, '$1')
        .trim()
        .toLowerCase();
}

function checkTypingAnswer() {
    const userCode = document.getElementById('code-input').value;
    const q = gameState.questions[gameState.currentQuestion];

    if (!userCode.trim()) {
        showTypingFeedback('กรุณาพิมพ์โค้ดก่อนตรวจคำตอบ', 'error');
        return;
    }

    gameState.userCodes[gameState.currentQuestion] = userCode;

    const normalizedUserCode = normalizeCode(userCode);
    let isCorrect = false;

    if (q.acceptedAnswers) {
        isCorrect = q.acceptedAnswers.some(code => normalizeCode(code) === normalizedUserCode);
    } else {
        isCorrect = normalizeCode(q.answer) === normalizedUserCode;
    }

    gameState.answers[gameState.currentQuestion] = isCorrect ? 1 : 0;

    if (isCorrect) {
        showTypingFeedback('✓ ถูกต้อง! โค้ดของคุณถูกต้องแล้ว', 'success');
        document.getElementById('check-btn').classList.add('hidden');
        document.getElementById('typing-next-btn').classList.remove('hidden');
    } else {
        showTypingFeedback('✗ ยังไม่ถูกต้อง ลองตรวจสอบโค้ดอีกครั้ง', 'error');
    }
}

function showTypingFeedback(message, type) {
    const feedback = document.getElementById('typing-feedback');
    feedback.textContent = message;
    feedback.className = `mt-2 text-sm p-3 rounded-lg ${type === 'success' ? 'bg-green-900/30 border border-green-700 text-green-300' : 'bg-red-900/30 border border-red-700 text-red-300'}`;
    feedback.classList.remove('hidden');
}

function nextTypingQuestion() {
    gameState.currentQuestion++;

    if (gameState.currentQuestion >= gameState.typingQuestionCount) {
        calculateTypingResults();
        showTypingResults();
    } else {
        renderTypingQuestion();
    }
}

function calculateTypingResults() {
    gameState.score = gameState.answers.reduce((sum, answer) => sum + answer, 0);
}

function showTypingResults() {
    const total = gameState.typingQuestionCount;
    const percent = Math.round((gameState.score / total) * 100);

    let scoreColor = 'text-red-400';
    if (percent >= 80) scoreColor = 'text-green-400';
    else if (percent >= 60) scoreColor = 'text-yellow-400';
    else if (percent >= 40) scoreColor = 'text-orange-400';

    document.getElementById('score-display').textContent = `${gameState.score}/${total}`;
    document.getElementById('score-display').className = `text-5xl font-bold mb-2 ${scoreColor}`;
    document.getElementById('score-percent').textContent = `${percent}%`;
    document.getElementById('speed-total-score').classList.add('hidden');

    renderTypingResultsList();
    showScreen('results');
}

function renderTypingResultsList() {
    const container = document.getElementById('results-list');
    let html = '';

    gameState.questions.forEach((q, i) => {
        const isCorrect = gameState.answers[i] === 1;
        const userCode = gameState.userCodes[i] || 'ไม่ได้พิมพ์โค้ด';
        const statusClass = isCorrect ? 'border-green-500' : 'border-red-500';
        const statusIcon = isCorrect ?
            '<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' :
            '<svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>';

        html += `
          <div class="p-4 rounded-lg bg-slate-800 border-l-4 ${statusClass}">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center gap-3">
                ${statusIcon}
                <span class="font-bold text-white">ข้อ ${i + 1}</span>
              </div>
              <span class="${isCorrect ? 'text-green-400' : 'text-red-400'} font-semibold">${isCorrect ? 'ถูกต้อง' : 'ผิด'}</span>
            </div>
            
            <div class="mb-3">
              <div class="text-slate-300 mb-2">${q.question}</div>
            </div>
            
            <div class="mb-3">
              <div class="text-slate-400 text-sm mb-1">โค้ดที่คุณพิมพ์:</div>
              <div class="code-block p-3">
                <pre class="code-font ${isCorrect ? 'text-green-400' : 'text-red-400'} text-sm whitespace-pre-wrap">${escapeHtml(userCode)}</pre>
              </div>
            </div>
            
            <div class="mt-3 p-3 rounded bg-slate-700/50">
              <div class="text-green-400 font-semibold mb-1 text-sm">เฉลย:</div>
              <div class="code-block p-3 mb-2">
                <pre class="code-font text-green-400 text-sm whitespace-pre-wrap">${escapeHtml(q.answer)}</pre>
              </div>
              <div class="text-slate-300 text-sm">${q.explanation}</div>
            </div>
          </div>
        `;
    });

    container.innerHTML = html;
}

function resetSetup() {
    gameState.difficulty = null;
    gameState.questionCount = 5;
    document.getElementById('diff-beginner').classList.remove('border-green-500');
    document.getElementById('diff-intermediate').classList.remove('border-yellow-500');
    document.getElementById('count-5').classList.remove('border-blue-500');
    document.getElementById('count-10').classList.remove('border-blue-500');
    document.getElementById('start-logic-btn').disabled = true;
}

function setDifficulty(diff) {
    gameState.difficulty = diff;
    document.getElementById('diff-beginner').classList.toggle('border-green-500', diff === 'beginner');
    document.getElementById('diff-intermediate').classList.toggle('border-yellow-500', diff === 'intermediate');
    checkStartButton();
}

function setQuestionCount(count) {
    gameState.questionCount = count;
    document.getElementById('count-5').classList.toggle('border-blue-500', count === 5);
    document.getElementById('count-10').classList.toggle('border-blue-500', count === 10);
    checkStartButton();
}

function checkStartButton() {
    document.getElementById('start-logic-btn').disabled = !gameState.difficulty;
}

// Logic Game
function startLogicGame() {
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.answers = [];

    const questionBank = gameState.difficulty === 'beginner' ? beginnerQuestions : intermediateQuestions;
    gameState.questions = shuffleArray([...questionBank]).slice(0, gameState.questionCount);

    document.getElementById('total-q').textContent = gameState.questionCount;
    showScreen('logic-game');
    renderQuestion();
}

function renderQuestion() {
    const q = gameState.questions[gameState.currentQuestion];
    const container = document.getElementById('question-container');

    document.getElementById('current-q').textContent = gameState.currentQuestion + 1;
    document.getElementById('progress-bar').style.width = ((gameState.currentQuestion) / gameState.questionCount * 100) + '%';

    const isLastQuestion = gameState.currentQuestion === gameState.questionCount - 1;
    const nextBtn = document.getElementById('next-btn');
    nextBtn.innerHTML = isLastQuestion ?
        'ดูผลลัพธ์ <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>' :
        'ข้อถัดไป <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>';

    const typeLabels = {
        1: 'ทายผลลัพธ์จากโค้ด',
        2: 'เลือกโค้ดที่ถูกต้อง',
        3: 'เติมเครื่องหมาย',
        4: 'คำนวณค่าตัวแปร',
        5: 'คำถามเกี่ยวกับ mod (%)'
    };
    document.getElementById('question-type-label').textContent = typeLabels[q.type] || '';

    let html = `<div class="mb-4"><h3 class="text-lg font-semibold text-white mb-4">${q.question}</h3>`;

    if (q.code) {
        html += `<div class="code-block p-4 mb-4"><pre class="code-font text-green-400 text-sm whitespace-pre-wrap">${escapeHtml(q.code)}</pre></div>`;
    }

    html += `<div class="space-y-3">`;
    q.options.forEach((opt, i) => {
        const label = String.fromCharCode(65 + i);
        const isCode = q.type === 2;
        html += `
          <button onclick="selectAnswer(${i})" id="opt-${i}" class="option-btn w-full p-4 rounded-lg text-left flex items-center gap-3 bg-slate-800">
            <span class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">${label}</span>
            <span class="${isCode ? 'code-font text-sm' : ''}">${escapeHtml(opt)}</span>
          </button>
        `;
    });
    html += `</div></div>`;

    container.innerHTML = html;
}

function selectAnswer(index) {
    gameState.answers[gameState.currentQuestion] = index;

    document.querySelectorAll('[id^="opt-"]').forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
    });
}

function nextQuestion() {
    if (gameState.answers[gameState.currentQuestion] === undefined) {
        gameState.answers[gameState.currentQuestion] = -1;
    }

    gameState.currentQuestion++;

    if (gameState.currentQuestion >= gameState.questionCount) {
        calculateResults();
        showResults();
    } else {
        renderQuestion();
    }
}

// Speed Quiz Game
function startSpeedGame() {
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.speedScore = 0;
    gameState.answers = [];
    gameState.questions = shuffleArray([...speedQuestions]).slice(0, 10);

    showScreen('speed-game');
    startSpeedQuestion();
}

function startSpeedQuestion() {
    speedState.phase = 'read';
    speedState.timeLeft = 5;
    speedState.answerLocked = false;
    speedState.answerTime = 0;

    document.getElementById('speed-current-q').textContent = gameState.currentQuestion + 1;
    document.getElementById('speed-options').classList.add('hidden');
    document.getElementById('phase-text').textContent = 'อ่านคำถาม...';
    document.getElementById('timer-bar').style.width = '100%';
    document.getElementById('timer-bar').classList.remove('bg-green-500');
    document.getElementById('timer-bar').classList.add('bg-orange-500');

    renderSpeedQuestion();
    startTimer();
}

function renderSpeedQuestion() {
    const q = gameState.questions[gameState.currentQuestion];
    const container = document.getElementById('speed-question-container');

    container.innerHTML = `
        <div class="text-center">
          <div class="code-block p-4 inline-block">
            <pre class="code-font text-green-400">${escapeHtml(q.code)}</pre>
          </div>
        </div>
      `;
}

function renderSpeedOptions() {
    const q = gameState.questions[gameState.currentQuestion];
    const container = document.getElementById('speed-options');
    const questionContainer = document.getElementById('speed-question-container');

    // Hide question when showing options
    questionContainer.innerHTML = '';

    let html = '';
    q.options.forEach((opt, i) => {
        const label = String.fromCharCode(65 + i);
        const colors = ['bg-red-600 hover:bg-red-700', 'bg-blue-600 hover:bg-blue-700', 'bg-yellow-600 hover:bg-yellow-700', 'bg-green-600 hover:bg-green-700'];
        html += `
          <button onclick="selectSpeedAnswer(${i})" id="speed-opt-${i}" class="p-6 rounded-lg text-white font-bold text-xl ${colors[i]} transition-all">
            ${label}. ${escapeHtml(opt)}
          </button>
        `;
    });

    container.innerHTML = html;
    container.classList.remove('hidden');
}

function selectSpeedAnswer(index) {
    if (speedState.answerLocked) return;

    speedState.answerLocked = true;
    speedState.answerTime = 3 - speedState.timeLeft;
    gameState.answers[gameState.currentQuestion] = index;

    document.querySelectorAll('[id^="speed-opt-"]').forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('ring-4', 'ring-white');
        }
        btn.classList.add('locked');
    });
}

function startTimer() {
    if (speedState.timer) clearInterval(speedState.timer);

    speedState.timer = setInterval(() => {
        speedState.timeLeft -= 0.1;

        if (speedState.phase === 'read') {
            const percent = (speedState.timeLeft / 5) * 100;
            document.getElementById('timer-bar').style.width = percent + '%';
            document.getElementById('countdown-text').textContent = Math.ceil(speedState.timeLeft);

            if (speedState.timeLeft <= 0) {
                speedState.phase = 'answer';
                speedState.timeLeft = 3;
                document.getElementById('phase-text').textContent = 'ตอบเลย!';
                document.getElementById('timer-bar').classList.remove('bg-orange-500');
                document.getElementById('timer-bar').classList.add('bg-green-500');
                renderSpeedOptions();
            }
        } else {
            const percent = (speedState.timeLeft / 3) * 100;
            document.getElementById('timer-bar').style.width = percent + '%';
            document.getElementById('countdown-text').textContent = Math.ceil(speedState.timeLeft);

            if (speedState.timeLeft <= 0) {
                clearInterval(speedState.timer);
                if (!speedState.answerLocked) {
                    gameState.answers[gameState.currentQuestion] = -1;
                }
                nextSpeedQuestion();
            }
        }
    }, 100);
}

function nextSpeedQuestion() {
    gameState.currentQuestion++;

    if (gameState.currentQuestion >= 10) {
        clearInterval(speedState.timer);
        calculateSpeedResults();
        showResults();
    } else {
        startSpeedQuestion();
    }
}

function calculateResults() {
    gameState.score = 0;
    gameState.questions.forEach((q, i) => {
        if (gameState.answers[i] === q.correct) {
            gameState.score++;
        }
    });
}

function calculateSpeedResults() {
    gameState.score = 0;
    gameState.speedScore = 0;

    gameState.questions.forEach((q, i) => {
        if (gameState.answers[i] === q.correct) {
            gameState.score++;
            const timeBonus = Math.max(0, 3 - (gameState.answers[i] !== -1 ? 1 : 3));
            gameState.speedScore += Math.round(100 + timeBonus * 100);
        }
    });
}

function showResults() {
    const total = gameState.currentGame === 'logic' ? gameState.questionCount :
        gameState.currentGame === 'typing' ? gameState.typingQuestionCount : 10;
    const percent = Math.round((gameState.score / total) * 100);

    let scoreColor = 'text-red-400';
    if (percent >= 80) scoreColor = 'text-green-400';
    else if (percent >= 60) scoreColor = 'text-yellow-400';
    else if (percent >= 40) scoreColor = 'text-orange-400';

    document.getElementById('score-display').textContent = `${gameState.score}/${total}`;
    document.getElementById('score-display').className = `text-5xl font-bold mb-2 ${scoreColor}`;
    document.getElementById('score-percent').textContent = `${percent}%`;

    const speedScoreEl = document.getElementById('speed-total-score');
    if (gameState.currentGame === 'speed') {
        speedScoreEl.textContent = `คะแนนรวม: ${gameState.speedScore} คะแนน`;
        speedScoreEl.classList.remove('hidden');
    } else {
        speedScoreEl.classList.add('hidden');
    }

    renderResultsList();
    showScreen('results');
}

function renderResultsList() {
    const container = document.getElementById('results-list');
    let html = '';

    gameState.questions.forEach((q, i) => {
        const userAnswer = gameState.answers[i];
        const isCorrect = userAnswer === q.correct;
        const statusClass = isCorrect ? 'border-green-500' : 'border-red-500';
        const statusIcon = isCorrect ?
            '<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' :
            '<svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>';

        html += `
          <div class="p-4 rounded-lg bg-slate-800 border-l-4 ${statusClass}">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center gap-3">
                ${statusIcon}
                <span class="font-bold text-white">ข้อ ${i + 1}</span>
              </div>
              <span class="${isCorrect ? 'text-green-400' : 'text-red-400'} font-semibold">${isCorrect ? 'ถูกต้อง' : 'ผิด'}</span>
            </div>
            
            <div class="mb-3">
              <div class="text-slate-300 mb-2">${q.question}</div>
              ${q.code ? `<div class="code-block p-3 mb-2"><pre class="code-font text-green-400 text-sm">${escapeHtml(q.code)}</pre></div>` : ''}
            </div>
            
            <div class="text-sm">
              <div class="mb-1">
                <span class="text-slate-400">คำตอบของคุณ:</span>
                <span class="${isCorrect ? 'text-green-400' : 'text-red-400'} ml-2">
                  ${userAnswer === -1 ? 'ไม่ได้ตอบ' : `${String.fromCharCode(65 + userAnswer)}. ${q.options[userAnswer]}`}
                </span>
              </div>
              ${!isCorrect ? `
                <div class="mt-3 p-3 rounded bg-slate-700/50">
                  <div class="text-green-400 font-semibold mb-1">เฉลย: ${String.fromCharCode(65 + q.correct)}. ${q.options[q.correct]}</div>
                  <div class="text-slate-300 text-sm">${q.explanation}</div>
                </div>
              ` : ''}
            </div>
          </div>
        `;
    });

    container.innerHTML = html;
}

function playAgain() {
    if (gameState.currentGame === 'logic') {
        showScreen('logic-setup');
        resetSetup();
    } else if (gameState.currentGame === 'speed') {
        startSpeedGame();
    } else if (gameState.currentGame === 'typing') {
        showScreen('typing-setup');
        resetTypingSetup();
    }
}

// Utilities
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
updateUI();