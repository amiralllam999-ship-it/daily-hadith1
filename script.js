// مجموعة الأحاديث النبوية وتفسيرها
const hadiths = [
    {
        text: "من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.",
        source: "صحيح البخاري",
        explanation: "هذا الحديث يحث المسلم على حفظ لسانه، فيأمره أن يتكلم بالخير وإلا فليصمت. وهذا يدل على أهمية الكلمة وتأثيرها، وأن المسلم مسؤول عن كل كلمة يقولها."
    },
    {
        text: "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.",
        source: "صحيح البخاري",
        explanation: "النية أساس كل عمل، فبدون النية الصالحة لا تقبل الأعمال. فالعبرة في قبول العمل عند الله بنية صاحبه وإخلاصه لله تعالى."
    },
    {
        text: "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
        source: "صحيح البخاري",
        explanation: "هذا الحديث يوضح معنى كمال الإيمان، وهو أن يحب المسلم لأخيه المسلم ما يحبه لنفسه من الخير، وهذا يدل على أهمية التراحم والتآخي بين المسلمين."
    },
    {
        text: "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.",
        source: "سنن الترمذي",
        explanation: "هذا الحديث جامع لثلاث وصايا مهمة: الأولى تقوى الله في السر والعلن، والثانية المبادرة إلى التوبة والاستغفار، والثالثة معاملة الناس بالأخلاق الحسنة."
    },
    {
        text: "من حسن إسلام المرء تركه ما لا يعنيه.",
        source: "سنن الترمذي",
        explanation: "من علامات كمال إسلام الشخص أن يترك ما لا يعنيه من الأقوال والأفعال، وهذا يدل على أهمية حفظ الوقت والجهد فيما ينفع، وترك الفضول والتطفل على الآخرين."
    },
    {
        text: "لا تغضب.",
        source: "صحيح البخاري",
        explanation: "هذا الحديث مختصر جامع، يحذر من الغضب وآثاره السيئة، ويأمر المسلم بالتحكم في نفسه عند الغضب، لأن الغضب قد يؤدي إلى أفعال وأقوال يندم عليها الإنسان لاحقًا."
    },
    {
        text: "المسلم من سلم المسلمون من لسانه ويده.",
        source: "صحيح البخاري",
        explanation: "هذا الحديث يحدد صفة المسلم الحقيقي، وهو الذي لا يؤذي المسلمين بلسانه ولا بيده، فيحفظ لسانه من الغيبة والنميمة والكذب، ويحفظ يده من الاعتداء على الآخرين."
    },
    {
        text: "تبسمك في وجه أخيك صدقة.",
        source: "سنن الترمذي",
        explanation: "هذا الحديث يبين أن الابتسامة في وجه المسلم تعتبر صدقة، مما يدل على أن الأعمال الصالحة ليست مقتصرة على الصدقات المالية، بل تشمل كل ما يسر المسلم ويؤلف القلوب."
    },
    {
        text: "الكلمة الطيبة صدقة.",
        source: "صحيح البخاري",
        explanation: "الكلمة الطيبة لها أجر الصدقة، وهذا يوسع مفهوم الصدقة ليشمل كل قول حسن يفرج به عن مكروب، أو يصلح بين متخاصمين، أو يعلم جاهلاً."
    },
    {
        text: "المؤمن للمؤمن كالبنيان يشد بعضه بعضًا.",
        source: "صحيح البخاري",
        explanation: "يشبه النبي صلى الله عليه وسلم المؤمنين بالبنيان المتلاحم، حيث يتعاونون ويتكاتفون، مما يدل على أهمية التضامن والتآزر بين أفراد المجتمع المسلم."
    },
    {
        text: "من لا يشكر الناس لا يشكر الله.",
        source: "سنن الترمذي",
        explanation: "هذا الحديث يربط بين شكر الناس وشكر الله، فمن لم يشكر معروف الناس ولم يعترف بفضلهم، فإنه لا يشكر الله حق الشكر."
    },
    {
        text: "البر حسن الخلق.",
        source: "صحيح مسلم",
        explanation: "يحدد النبي صلى الله عليه وسلم معنى البر بأنه حسن الخلق، مما يدل على أن الأخلاق الحسنة من أعظم القربات إلى الله تعالى."
    },
    {
        text: "الدين النصيحة.",
        source: "صحيح مسلم",
        explanation: "هذا الحديث يعرف الدين بأنه النصيحة لله ولرسوله ولأئمة المسلمين وعامتهم، مما يدل على أهمية النصيحة في بناء المجتمع المسلم."
    },
    {
        text: "لا يحل لمسلم أن يهجر أخاه فوق ثلاث ليال.",
        source: "صحيح البخاري",
        explanation: "يحرم الإسلام الهجران بين المسلمين لأكثر من ثلاثة أيام، تشجيعًا للمصالحة وإزالة للضغائن، وحرصًا على وحدة الصف المسلم."
    },
    {
        text: "إن الله يحب إذا عمل أحدكم عملاً أن يتقنه.",
        source: "شعب الإيمان للبيهقي",
        explanation: "هذا الحديث يحث على إتقان العمل وإحكامه، مما يدل على أن الإسلام يدعو إلى الجودة والإتقان في كل شيء."
    }
];

// العناصر الرئيسية في الصفحة
const showHadithBtn = document.getElementById('showHadithBtn');
const hadithContainer = document.getElementById('hadithContainer');
const hadithText = document.getElementById('hadithText');
const hadithSource = document.getElementById('hadithSource');
const explanationContainer = document.getElementById('explanationContainer');
const explanationText = document.getElementById('explanationText');
const controls = document.getElementById('controls');
const newHadithBtn = document.getElementById('newHadithBtn');
const explanationBtn = document.getElementById('explanationBtn');
const backBtn = document.getElementById('backBtn');

// متغير لتخزين الحديث الحالي
let currentHadithIndex = -1;

// دالة لعرض حديث عشوائي
function showRandomHadith() {
    // اختيار حديث عشوائي مختلف عن السابق
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * hadiths.length);
    } while (newIndex === currentHadithIndex && hadiths.length > 1);
    
    currentHadithIndex = newIndex;
    
    // عرض الحديث ومصدره
    hadithText.textContent = hadiths[currentHadithIndex].text;
    hadithSource.textContent = hadiths[currentHadithIndex].source;
    
    // إخفاء التفسير إذا كان ظاهرًا
    explanationContainer.style.display = 'none';
    
    // إظهار صندوق الحديث وأزرار التحكم
    hadithContainer.style.display = 'block';
    controls.style.display = 'flex';
    
    // إخفاء زر عرض الحديث الأساسي
    showHadithBtn.style.display = 'none';
}

// دالة لعرض تفسير الحديث
function showExplanation() {
    explanationText.textContent = hadiths[currentHadithIndex].explanation;
    explanationContainer.style.display = 'block';
}

// دالة للعودة للشاشة الرئيسية
function backToStart() {
    hadithContainer.style.display = 'none';
    explanationContainer.style.display = 'none';
    controls.style.display = 'none';
    showHadithBtn.style.display = 'block';
}

// إضافة المستمعين للأحداث
showHadithBtn.addEventListener('click', showRandomHadith);
newHadithBtn.addEventListener('click', showRandomHadith);
explanationBtn.addEventListener('click', showExplanation);
backBtn.addEventListener('click', backToStart);