function flagHtml(code) {
    return "<span class='flag-badge flag-" + code + "' aria-hidden='true'></span>";
}

var tabs = [["🏠", "Սկիզբ"], [flagHtml("it"), "Ֆաշիզմ"], [flagHtml("de"), "Նացիզմ"], ["⚖️", "Համեմատություն"], ["🕰️", "Ժամանակագրություն"], ["🎯", "Թեստ"], ["✦", "AI օգնական"]], cur = 0;
var nav = document.getElementById("nav");
tabs.forEach(function (n, i) { var b = document.createElement("button"); b.innerHTML = n[0] + " <span>" + n[1] + "</span>"; b.onclick = function () { show(i) }; nav.appendChild(b) });
function show(i) {
    cur = i;
    document.body.classList.toggle("ai-tab-active", i === 6);
    document.querySelectorAll("section").forEach(function (s, k) { s.classList.toggle("on", k === i) });
    nav.querySelectorAll("button").forEach(function (b, k) { b.classList.toggle("on", k === i); if (k === i) b.scrollIntoView({ inline: "center", block: "nearest" }) });
    document.getElementById("prog").style.width = ((i + 1) / tabs.length * 100) + "%";
    document.getElementById("pv").style.visibility = i ? "visible" : "hidden";
    document.getElementById("nxt").style.visibility = i < tabs.length - 1 ? "visible" : "hidden";
    window.scrollTo({ top: 0 });
    try { location.hash = "tab" + i } catch (e) { }
}
document.getElementById("pv").onclick = function () { show(cur - 1) };
document.getElementById("nxt").onclick = function () { show(cur + 1) };

function tiles(id, a) { document.getElementById(id).innerHTML = a.map(function (t) { return "<div class='tile'><div class='ic'>" + t[0] + "</div><h3>" + t[1] + "</h3><p>" + t[2] + "</p></div>" }).join("") }
tiles("g1", [
    ["📉", "Առաջացման պատճառները", "Առաջին աշխարհամարտում Իտալիան տվեց ավելի քան 650 հազար զոհ, սակայն չստացավ խոստացված տարածքները («խեղված հաղթանակ»)։ 1919–1920 թթ. «Կարմիր երկամյակի» գործադուլները և սղաճը վախեցրին միջին խավին ու խոշոր կապիտալին։"],
    ["🏛️", "Ամենակարող պետություն", "Գաղափարախոս Ջովաննի Ջենտիլեի և Մուսոլինիի բանաձևով՝ «Ամեն ինչ պետության մեջ, ոչինչ պետությունից դուրս, ոչինչ պետության դեմ»։ Պետությունը վեր է անհատից, խորհրդարանից և իրավունքներից։"],
    ["👤", "Դուչե և «Գերօրենքներ»", "1923-ի Աչերբոյի օրենքը ֆաշիստներին ապահովեց խորհրդարանական մեծամասնություն։ 1924-ին սպանվեց պատգամավոր Ջակոմո Մատեոտտին, իսկ 1925–26 թթ. «գերֆաշիստական օրենքներով» արգելվեցին ընդդիմադիր կուսակցություններն ու մամուլը։"],
    ["🥋", "«Սև շապիկներ» և OVRA", "Զինված խմբերը (MVSN) ահաբեկում էին արհմիություններին ու սոցիալիստներին։ 1922 թ. հոկտեմբերի 27–29-ի «Երթ դեպի Հռոմ»-ից հետո Մուսոլինին ստացավ իշխանությունը, իսկ 1927-ին ստեղծվեց OVRA գաղտնի ոստիկանությունը։"],
    ["🏭", "Կորպորատիվ տնտեսություն", "1927-ի «Աշխատանքի խարտիայով» (Carta del Lavoro) ստեղծվեցին 22 պետական կորպորացիաներ՝ միավորելով գործատուներին ու աշխատողներին։ Գործադուլներն արգելվեցին, արհմիությունները՝ լուծարվեցին։"],
    ["⛪", "Լատերանյան պայմանագրեր (1929)", "1929 թ. փետրվարի 11-ին Վատիկանի հետ կնքված պայմանագրով ստեղծվեց Վատիկան քաղաք-պետությունը, իսկ կաթոլիկությունը ճանաչվեց պետական կրոն՝ ապահովելով եկեղեցու լոյալությունը ռեժիմին։"],
    ["⚔️", "Ագրեսիա և գաղութներ", "1935–36 թթ. Իտալիան գրավեց Եթովպիան՝ կիրառելով քիմիական զենք (իպրիտ)։ 1936–39 թթ. զորք ուղարկեց Իսպանիայի քաղաքացիական պատերազմ, իսկ 1939 թ. ապրիլին գրավեց Ալբանիան։"],
    ["📢", "Քարոզչություն և Balilla", "«Հավատալ, հնազանդվել, կռվել» կարգախոսի ներքո դպրոցները, ռադիոն և Cinecittà կինոստուդիան ծառայում էին Մուսոլինիի պաշտամունքին։ 8–18 տարեկանները ներգրավվում էին Balilla երիտասարդական կառույցներում։"],
    ["📜", "Ռասայական օրենքներ և անկում", "1938-ին ընդունվեցին հակահրեական օրենքներ։ 1940 թ. հունիսի 10-ին Իտալիան մտավ պատերազմ։ 1943 թ. հուլիսի 25-ին Մուսոլինին պաշտոնանկ արվեց, իսկ 1945 թ. ապրիլի 28-ին գնդակահարվեց պարտիզանների կողմից։"]]);

tiles("g2", [
    ["📉", "Առաջացման պատճառները", "1919 թ. Վերսալի պայմանագրով Գերմանիան կորցրեց տարածքների 13%-ը, պարտավորվեց վճարել 132 մլրդ ոսկե մարկ ռեպարացիա և բանակը սահմանափակեց 100 հազար զինվորով։ 1923-ի հիպերինֆլյացիան և 1929-ի ճգնաժամը (6 մլն գործազուրկ) ուժեղացրին NSDAP-ին։"],
    ["🏛️", "Իշխանության զավթումը (1933–34)", "1933 թ. հունվարի 30-ին Հիտլերը դարձավ կանցլեր։ Փետրվարի 27-ի Ռայխստագի հրդեհից հետո կասեցվեցին ազատությունները, մարտի 23-ի «Լիազորման օրենքով» խորհրդարանը զրկվեց ուժից, իսկ 1934-ի օգոստոսի 2-ին նա դարձավ «Ֆյուրեր»։"],
    ["✡️", "Ռասայական օրենքներ", "Նացիզմը հենվում էր կեղծ գիտական «արիական» տեսության վրա։ 1935 թ. սեպտեմբերի 15-ի Նյուրնբերգյան օրենքներով հրեաները զրկվեցին քաղաքացիությունից, իսկ 1938 թ. նոյեմբերի 9–10-ի «Բյուրեղապակե գիշերը» դարձավ զանգվածային ջարդերի սկիզբ։"],
    ["🗺️", "«Կենսական տարածք» (Lebensraum)", "1936-ին զորք մտցվեց Ռեյնլանդ, 1938-ին կատարվեց Ավստրիայի Անշլյուսը և Սուդետների բռնակցումը։ 1939 թ. սեպտեմբերի 1-ին Լեհաստանի վրա հարձակումով սկսվեց Երկրորդ աշխարհային պատերազմը, 1941 թ. հունիսի 22-ին՝ հարձակումը ԽՍՀՄ-ի վրա։"],
    ["🕯️", "Հոլոքոստ («Վերջնական լուծում»)", "1942 թ. հունվարի 20-ի Վանզեի կոնֆերանսում համակարգվեց հրեաների ոչնչացումը։ Աուշվից-Բիրկենաու, Տրեբլինկա, Սոբիբոր և այլ ճամբարներում սպանվեց շուրջ 6 մլն հրեա, հարյուր հազարավոր ռոմաներ, հաշմանդամներ («Ակցիա T4») և ռազմագերիներ։"],
    ["🔒", "SS, Գեստապո և ճամբարներ", "Հայնրիխ Հիմլերի ղեկավարած SS-ը և Գեստապո գաղտնի ոստիկանությունը վերահսկում էին ամեն ինչ։ 1933-ին բացվեց Դախաուն, ապա՝ Բուխենվալդը (1937), Զաքսենհաուզենը (1936) և հարյուրավոր այլ ճամբարներ։"],
    ["📢", "Քարոզչություն և Հիտլերյուգենդ", "Յոզեֆ Գեբելսի նախարարությունը 1933 թ. մայիսի 10-ին կազմակերպեց գրքերի այրում, տարածեց էժան ռադիոներ («Volksempfänger») և արգելեց այլախոհությունը։ 1936-ից Hitlerjugend-ը դարձավ պարտադիր երիտասարդների համար։"],
    ["⚙️", "Ռազմական տնտեսություն", "1936-ի Քառամյա պլանով (Գյորինգ) տնտեսությունը վերակառուցվեց պատերազմի համար՝ կառուցվեցին ավտոբաններ և ռազմական գործարաններ։ Պատերազմի ընթացքում Գերմանիան շահագործեց ավելի քան 10 մլն հարկադիր աշխատողի։"],
    ["⚖️", "Պարտություն և Նյուրնբերգ", "1943-ի Ստալինգրադի և 1944-ի Նորմանդիայի պարտություններից հետո 1945 թ. ապրիլի 30-ին Հիտլերն ինքնասպան եղավ, մայիսի 8-ին Գերմանիան կապիտուլյացիա ստորագրեց, իսկ 1945–46 թթ. Նյուրնբերգում դատապարտվեցին նացիստական ղեկավարները։"]]);

var sim = [
    ["Միակուսակցական դիկտատուրա", "Արգելվեցին բոլոր ընդդիմադիր կուսակցությունները, ազատ մամուլը և անկախ արհմիությունները։"],
    ["Տոտալիտար վերահսկողություն", "Պետությունը վերահսկում էր կրթությունը, մշակույթը, տնտեսությունը և քաղաքացիների անձնական կյանքը։"],
    ["Գաղտնի ոստիկանություն և տեռոր", "Քաղաքական հակառակորդները ձերբակալվում, աքսորվում կամ սպանվում էին (OVRA Իտալիայում, Գեստապո և SS Գերմանիայում)։"],
    ["Քարոզչություն և գրաքննություն", "Ռադիոն, կինոն, թերթերը և դպրոցական դասագրքերը ծառայում էին պետական գաղափարախոսությանը։"],
    ["Ծայրահեղ ազգայնականություն", "Ազգային կամ պետական շահը բարձր էր դրվում անհատի իրավունքներից ու ազատություններից։"],
    ["Հակադեմոկրատիզմ", "Խորհրդարանական ժողովրդավարությունը, ընտրական մրցակցությունը և խոսքի ազատությունը մերժվում էին։"],
    ["Հակակոմունիզմ", "Կոմունիստական և սոցիալիստական շարժումները համարվում էին գլխավոր ներքին թշնամին։"],
    ["Ռազմականացում և ագրեսիա", "Պատերազմը գովաբանվում էր որպես ազգային վերածննդի միջոց, ստեղծվում էին կուսակցական զինված խմբեր։"],
    ["Երիտասարդության գաղափարականացում", "Պետական կազմակերպությունները (Balilla, Hitlerjugend) դաստիարակում էին ռեժիմին հավատարիմ սերունդ։"],
    ["Առաջնորդի պաշտամունք", "Ամբողջ իշխանությունը կենտրոնացված էր անսխալական հռչակված առաջնորդի ձեռքում։"],
    ["Ռազմաքաղաքական դաշինք", "1936-ի «Հռոմ–Բեռլին առանցք», 1939-ի «Պողպատե պակտ» և 1940-ի Եռակողմ պակտ Ճապոնիայի հետ։"],
    ["Պատմական ավարտ", "Երկու վարչակարգերն էլ կործանվեցին Երկրորդ համաշխարհային պատերազմում՝ 1943–1945 թթ.։"]];

var dif = [
    ["Ծագում և կուսակցություն", "Իտալիա, 1919 թ. (PNF՝ 1921-ից)", "Գերմանիա, 1919–20 թթ. (NSDAP)"],
    ["Առաջնորդ", "Բենիտո Մուսոլինի («Դուչե»)", "Ադոլֆ Հիտլեր («Ֆյուրեր»)"],
    ["Գաղափարական առանցք", "Ամենակարող պետություն և ազգային միասնություն", "Կեղծ գիտական ռասիզմ և «արիական» գերազանցություն"],
    ["Հակասեմիտիզմ", "Սկզբում պաշտոնական ծրագրի մաս չէր. ռասայական օրենքներ ընդունվեցին 1938-ին", "Գաղափարախոսության կենտրոնական հիմքն էր 1920-ի ծրագրից սկսած"],
    ["Ցեղասպանություն", "Գաղութներում պատերազմական հանցագործություններ, բայց ոչ մահվան ճամբարների համակարգ", "Հոլոքոստ՝ արդյունաբերական մասշտաբի պետական ցեղասպանություն (~6 մլն հրեա)"],
    ["Տնտեսական մոդել", "Կորպորատիվիզմ՝ պետության ներքո 22 կորպորացիա", "Քառամյա ռազմական պլաններ, զանգվածային վերազինում և >10 մլն հարկադիր աշխատող"],
    ["Պետական կառուցվածք", "Թագավոր Վիկտոր Էմանուիլ III-ը պահպանեց գահը և 1943-ին պաշտոնանկ արեց Մուսոլինիին", "Միապետություն չկար. 1934-ից Հիտլերը միավորեց նախագահի ու կանցլերի բացարձակ իշխանությունը"],
    ["Եկեղեցի", "1929 թ. Լատերանյան պայմանագրերով Վատիկանը ստացավ ինքնիշխանություն և կաթոլիկության պետական կարգավիճակ", "1933-ի կոնկորդատից հետո եկեղեցիները ենթարկվեցին հալածանքների ու վերահսկողության"],
    ["Զինված ուժային կառույցներ", "«Սև շապիկներ» (MVSN) և OVRA գաղտնի ոստիկանություն", "SA («Երկար դանակների գիշեր» 1934), SS և Գեստապո"],
    ["Աշխարհաքաղաքական նպատակ", "Միջերկրածովյան «նոր Հռոմեական կայսրություն» (Եթովպիա, Ալբանիա)", "Արևելյան Եվրոպայում «կենսական տարածք» (Lebensraum) և սլավոնների ստրկացում"],
    ["Իշխանության տևողություն", "1922–1943 թթ. (21 տարի)", "1933–1945 թթ. (12 տարի)"],
    ["Վերջաբան", "1943 թ. հուլիսի 25-ին պաշտոնանկություն, 1945 թ. ապրիլի 28-ին մահապատիժ", "1945 թ. ապրիլի 30-ին ինքնասպանություն, մայիսի 8-ին կապիտուլյացիա և Նյուրնբերգի դատավարություն"]];

var ft = "s", fl = document.getElementById("flt");
[["s", "🤝 Նմանություններ"], ["d", "⚡ Տարբերություններ"]].forEach(function (f) {
    var b = document.createElement("button"); b.textContent = f[1]; if (f[0] === "s") b.classList.add("on");
    b.onclick = function () { ft = f[0]; fl.querySelectorAll("button").forEach(function (x) { x.classList.remove("on") }); b.classList.add("on"); draw() }; fl.appendChild(b)
});
function draw() {
    var s = ft === "s";
    document.getElementById("th").innerHTML = s ? "<tr><th>Չափանիշ</th><th>Ընդհանուր երկուսի համար</th></tr>" : "<tr><th>Չափանիշ</th><th>Ֆաշիզմ (Իտալիա)</th><th>Նացիզմ (Գերմանիա)</th></tr>";
    document.getElementById("tb").innerHTML = (s ? sim : dif).map(function (r) { return "<tr>" + r.map(function (c, i) { return i ? "<td>" + c + "</td>" : "<td><b>" + c + "</b></td>" }).join("") + "</tr>" }).join("")
}
draw();

var tlIt = [
    ["1919 մարտի 23", "Միլանում Մուսոլինին հիմնում է «Fasci italiani di combattimento» շարժումը։"],
    ["1921 նոյեմբեր", "Շարժումը վերակազմավորվում է Ազգային ֆաշիստական կուսակցության (PNF)։"],
    ["1922 հոկտ. 27–30", "«Երթ դեպի Հռոմ». թագավոր Վիկտոր Էմանուիլ III-ը Մուսոլինիին նշանակում է վարչապետ։"],
    ["1923–1924", "Աչերբոյի ընտրական օրենք (1923), կեղծված ընտրություններ և պատգամավոր Մատեոտտիի սպանություն (1924 հունիս)։"],
    ["1925–1926", "«Գերֆաշիստական օրենքներով» արգելվում են ընդդիմադիր կուսակցությունները, հիմնվում է OVRA-ն (1927)։"],
    ["1929 փետր. 11", "Լատերանյան պայմանագրեր Վատիկանի հետ. ստեղծվում է Վատիկան քաղաք-պետությունը։"],
    ["1935–1936", "Իտալիայի ներխուժումը Եթովպիա՝ քիմիական զենքի կիրառմամբ. Ազգերի լիգայի պատժամիջոցներ։"],
    ["1936 հոկտեմբեր", "Իտալիան և Գերմանիան ձևավորում են «Հռոմ–Բեռլին առանցքը»։"],
    ["1938", "Հրապարակվում է «Ռասայի մանիֆեստը» և ընդունվում են հակահրեական օրենքներ։"],
    ["1939 ապրիլ–մայիս", "Ալբանիայի բռնակցում (ապրիլի 7) և «Պողպատե պակտ» Գերմանիայի հետ (մայիսի 22)։"],
    ["1940 հունիսի 10", "Իտալիան մտնում է Երկրորդ համաշխարհային պատերազմ՝ հարձակվելով Ֆրանսիայի վրա։"],
    ["1943 հուլիս–սեպտ.", "Հուլիսի 25-ին Մուսոլինին պաշտոնանկ և կալանավորվում է, սեպտեմբերի 8-ին Իտալիան հայտարարում է զինադադար։"],
    ["1945 ապրիլի 28", "Գերմանական հովանու տակ գործած Սալոյի հանրապետության անկումից հետո պարտիզանները գնդակահարում են Մուսոլինիին։"]];

var tlDe = [
    ["1919–1920", "Մյունխենում հիմնված DAP-ը 1920-ին վերանվանվում է NSDAP և ընդունում 25 կետից բաղկացած ծրագիրը։"],
    ["1923 նոյեմբ. 8–9", "Մյունխենում «Գարեջրի պուտչի» ձախողումը. Հիտլերը դատապարտվում է բանտարկության, որտեղ գրում է «Mein Kampf»-ը (1925)։"],
    ["1929–1932", "Մեծ ճգնաժամը գործազուրկ է դարձնում 6 մլն մարդու. 1932-ի հուլիսին NSDAP-ը դառնում է Ռայխստագի առաջին ուժը (37.3%)։"],
    ["1933 հունվ. 30", "Նախագահ Հինդենբուրգը Հիտլերին նշանակում է Գերմանիայի կանցլեր։"],
    ["1933 փետր.–մարտ", "Փետրվարի 27-ին Ռայխստագի հրդեհ, փետրվարի 28-ին իրավունքների կասեցում, մարտի 22-ին Դախաուի բացում, մարտի 23-ին՝ «Լիազորման օրենք»։"],
    ["1934 հունիս–օգոստ.", "Հունիսի 30-ին «Երկար դանակների գիշերը» (SA-ի ղեկավարության ոչնչացում), օգոստոսի 2-ին Հիտլերը դառնում է «Ֆյուրեր»։"],
    ["1935 սեպտ. 15", "Նյուրնբերգյան ռասայական օրենքները հրեաներին զրկում են քաղաքացիական իրավունքներից։"],
    ["1938 մարտ–նոյեմբ.", "Ավստրիայի Անշլյուս (մարտ), Մյունխենի համաձայնագիր և Սուդետների գրավում (սեպտեմբեր), «Բյուրեղապակե գիշեր» (նոյեմբերի 9–10)։"],
    ["1939 օգոստ.–սեպտ.", "Օգոստոսի 23-ին Մոլոտով–Ռիբենտրոպ պակտը, սեպտեմբերի 1-ին հարձակում Լեհաստանի վրա՝ Երկրորդ աշխարհամարտի սկիզբ։"],
    ["1941 հունիսի 22", "«Բարբարոսա» գործողությամբ Գերմանիան հարձակվում է ԽՍՀՄ-ի վրա. սկսվում են զանգվածային գնդակահարությունները։"],
    ["1942 հունվ. 20", "Վանզեի կոնֆերանսում համակարգվում է Եվրոպայի հրեաների «վերջնական լուծումը»՝ մահվան ճամբարներով։"],
    ["1945 ապրիլ–մայիս", "Ապրիլի 30-ին Հիտլերի ինքնասպանությունը Բեռլինում, մայիսի 8-ին Գերմանիայի անվերապահ կապիտուլյացիան։"],
    ["1945–1946", "Նյուրնբերգի միջազգային ռազմական տրիբունալը (նոյեմբերի 20, 1945 – հոկտեմբերի 1, 1946) դատապարտում է նացիստական առաջնորդներին։"]];

var tm = "it", tf = document.getElementById("tlf");
[["it", flagHtml("it") + " Ֆաշիզմ (Իտալիա)"], ["de", flagHtml("de") + " Նացիզմ (Գերմանիա)"]].forEach(function (f) {
    var b = document.createElement("button"); b.innerHTML = f[1]; if (f[0] === "it") b.classList.add("on");
    b.onclick = function () { tm = f[0]; tf.querySelectorAll("button").forEach(function (x) { x.classList.remove("on") }); b.classList.add("on"); drawTl() }; tf.appendChild(b)
});
function drawTl() {
    var c = tm === "it" ? "var(--it)" : "var(--de)", a = tm === "it" ? tlIt : tlDe;
    document.getElementById("tl").innerHTML = a.map(function (e) { return "<div class='ev' style='--c:" + c + "'><b>" + e[0] + "</b><div>" + e[1] + "</div></div>" }).join("")
}
drawTl();

var qs = [
    ["Որտե՞ղ և ե՞րբ Մուսոլինին հիմնադրեց ֆաշիստական շարժումը։", ["Գերմանիայում, 1923 թ.", "Իտալիայում, 1919 թ.", "Իսպանիայում, 1936 թ."], 1, "1919 թ. մարտի 23-ին Միլանում Մուսոլինին հիմնեց «Fasci italiani di combattimento» շարժումը։"],
    ["Ի՞նչ իրադարձությունից հետո Մուսոլինին նշանակվեց Իտալիայի վարչապետ։", ["Ռայխստագի հրդեհից", "«Երթ դեպի Հռոմ»-ից", "Լատերանյան պայմանագրից"], 1, "1922 թ. հոկտեմբերի 27–29-ի «Երթ դեպի Հռոմ»-ի ճնշմամբ թագավոր Վիկտոր Էմանուիլ III-ը նրան նշանակեց վարչապետ։"],
    ["Ի՞նչ կարգավորվեց 1929 թ. Լատերանյան պայմանագրերով։", ["Հռոմ–Բեռլին դաշինքը", "Վատիկանի կարգավիճակը և եկեղեցու հետ հարաբերությունները", "Եթովպիայի բռնակցումը"], 1, "1929 թ. փետրվարի 11-ի պայմանագրով ստեղծվեց Վատիկան քաղաք-պետությունը, և կաթոլիկությունը դարձավ պետական կրոն։"],
    ["Ո՞ր օրենքով 1933 թ. մարտին Գերմանիայի խորհրդարանը փաստացի լիազորությունները հանձնեց Հիտլերին։", ["Նյուրնբերգյան օրենքով", "Լիազորման օրենքով (Ermächtigungsgesetz)", "Վերսալի պայմանագրով"], 1, "1933 թ. մարտի 23-ի «Լիազորման օրենքը» Հիտլերի կառավարությանը թույլ տվեց օրենքներ ընդունել առանց Ռայխստագի։"],
    ["Ո՞րն էր նացիզմի գաղափարախոսության գլխավոր առանցքը՝ ի տարբերություն դասական իտալական ֆաշիզմի։", ["Կեղծ գիտական ռասիզմը և հակասեմիտիզմը", "Կորպորատիվ արհմիությունները", "Թագավորական իշխանության պահպանումը"], 0, "Իտալական ֆաշիզմը կենտրոնանում էր պետության վրա, մինչդեռ նացիզմի առանցքը ռասայական կեղծ տեսությունն ու հակասեմիտիզմն էին։"],
    ["Ե՞րբ ընդունվեցին Նյուրնբերգյան ռասայական օրենքները։", ["1933 թ. հունվարին", "1935 թ. սեպտեմբերին", "1939 թ. սեպտեմբերին"], 1, "1935 թ. սեպտեմբերի 15-ին ընդունված Նյուրնբերգյան օրենքներով հրեաները զրկվեցին Գերմանիայի քաղաքացիությունից։"],
    ["Ի՞նչ տեղի ունեցավ 1938 թ. նոյեմբերի 9–10-ի «Բյուրեղապակե գիշերը»։", ["Ստորագրվեց Մյունխենի համաձայնագիրը", "Ամբողջ Գերմանիայում կազմակերպվեցին հրեական ջարդեր ու սինագոգների հրկիզումներ", "Գերմանիան հարձակվեց Լեհաստանի վրա"], 1, "«Բյուրեղապակե գիշերը» պետականորեն ուղղորդված համազգային ջարդ էր հրեաների, նրանց խանութների ու սինագոգների դեմ։"],
    ["Ո՞ր իրադարձությամբ սկսվեց Երկրորդ համաշխարհային պատերազմը Եվրոպայում։", ["1935 թ. Եթովպիա ներխուժմամբ", "1938 թ. Ավստրիայի Անշլյուսով", "1939 թ. սեպտեմբերի 1-ին Լեհաստանի վրա Գերմանիայի հարձակմամբ"], 2, "1939 թ. սեպտեմբերի 1-ին Լեհաստանի վրա հարձակումից երկու օր անց Մեծ Բրիտանիան և Ֆրանսիան պատերազմ հայտարարեցին Գերմանիային։"],
    ["Ի՞նչ քննարկվեց 1942 թ. հունվարի 20-ի Վանզեի կոնֆերանսում։", ["Իտալիայի հետ «Պողպատե պակտի» կնքումը", "Եվրոպայի հրեաների համակարգված ոչնչացումը («վերջնական լուծում»)", "Դախաուի ճամբարի փակումը"], 1, "Վանզեի կոնֆերանսում նացիստական բարձրաստիճան պաշտոնյաները համակարգեցին Հոլոքոստի իրականացումը։"],
    ["Ո՞ր դատավարությամբ 1945–1946 թթ. դատապարտվեցին նացիստական Գերմանիայի գլխավոր ղեկավարները։", ["Հռոմի դատավարությամբ", "Նյուրնբերգի միջազգային ռազմական տրիբունալով", "Վերսալի կոնֆերանսով"], 1, "1945 թ. նոյեմբերից 1946 թ. հոկտեմբեր ընթացած Նյուրնբերգի դատավարությունը սահմանեց պատերազմական ու մարդկության դեմ հանցագործությունների համար անձնական պատասխանատվություն։"]];
var qi = 0, sc = 0, qz = document.getElementById("quiz");
function q() {
    if (qi >= qs.length) { qz.innerHTML = "<div class='sum'><h2>🎉 Արդյունք. " + sc + " / " + qs.length + "</h2><button class='cta' onclick='qi=0;sc=0;q()'>Կրկին փորձել</button></div>"; return }
    var x = qs[qi]; qz.innerHTML = "<div class='qbar'><div style='width:" + (qi / qs.length * 100) + "%'></div></div><div class='note' style='text-align:left'>Հարց " + (qi + 1) + " / " + qs.length + "</div><h3>" + x[0] + "</h3>";
    x[1].forEach(function (o, k) {
        var b = document.createElement("button"); b.className = "opt"; b.textContent = o;
        b.onclick = function () {
            var good = k === x[2]; if (good) sc++; b.classList.add(good ? "ok" : "no");
            qz.querySelectorAll(".opt").forEach(function (z, m) { z.disabled = true; if (m === x[2]) z.classList.add("ok") });
            var e = document.createElement("div"); e.className = "exp"; e.innerHTML = (good ? "✅ Ճիշտ է։ " : "❌ Ոչ ճիշտ։ ") + x[3] + "<br><button class='cta' id='qn'>" + (qi < qs.length - 1 ? "Հաջորդ հարց →" : "Տեսնել արդյունքը") + "</button>";
            qz.appendChild(e); document.getElementById("qn").onclick = function () { qi++; q() }
        }; qz.appendChild(b)
    })
}
q();
var h = parseInt((location.hash || "").replace("#tab", "")); show(isNaN(h) || h < 0 || h > 6 ? 0 : h);

// ===== Modern ChatGPT/Gemini/Claude-style OpenRouter AI assistant =====
(function initHistoryAIChat() {
    const panel = document.getElementById("t6");
    const shell = panel ? panel.querySelector(".ai-shell") : null;
    const sidebarToggle = document.getElementById("aiSidebarToggle");
    const sidebarClose = document.getElementById("aiSidebarClose");
    const sidebarBackdrop = document.getElementById("aiSidebarBackdrop");
    const newChatBtn = document.getElementById("aiNewChatBtn");
    const historyList = document.getElementById("aiHistoryList");
    const modelPicker = document.getElementById("aiModelPicker");
    const modelPickerBtn = document.getElementById("aiModelPickerBtn");
    const currentModelLabel = document.getElementById("aiCurrentModelLabel");
    const modelDropdown = document.getElementById("aiModelDropdown");
    const topModelSearch = document.getElementById("aiTopModelSearch");
    const topModelList = document.getElementById("aiTopModelList");

    const viewport = document.getElementById("aiViewport");
    const welcome = document.getElementById("aiWelcome");
    const box = document.getElementById("aiChatMessages");
    const form = document.getElementById("aiChatForm");
    const input = document.getElementById("aiChatInput");
    const sendBtn = document.getElementById("aiChatSend");
    const stopBtn = document.getElementById("aiChatStop");

    const settingsModal = document.getElementById("aiSettingsModal");
    const openSettingsBtns = [document.getElementById("aiChatSettings")];
    const closeSettingsBtn = document.getElementById("aiCloseSettings");
    const keyInput = document.getElementById("aiChatApiKey");
    const toggleKeyVis = document.getElementById("aiToggleKeyVis");
    const saveBtn = document.getElementById("aiChatSaveKey");
    const deleteBtn = document.getElementById("aiChatDeleteKey");
    const status = document.getElementById("aiChatConfigStatus");

    if (!panel || !shell || !form || !input || !sendBtn || !box) return;

    const KEY_STORAGE = "gor_history_openrouter_key";
    const MODEL_STORAGE = "gor_history_openrouter_model";
    const CHATS_STORAGE = "gor_history_ai_chats_v1";
    const ACTIVE_STORAGE = "gor_history_ai_active_chat";
    const MODELS_CACHE_STORAGE = "gor_history_openrouter_models_v1";
    const SYSTEM_PROMPT = "You are an educational assistant explaining how Fascism and Nazism are structured and function as political ideologies and totalitarian systems (state control, racial theory, leader cult, propaganda, censorship, secret police, youth indoctrination, economy, and the Holocaust). Explain clearly, factually, and critically without praising or promoting these ideologies, and speak respectfully about mass atrocities. CRITICAL LANGUAGE RULE: Always reply STRICTLY and EXCLUSIVELY in the exact same language as the user's latest message. Never switch languages mid-answer.";

    let chats = loadChats();
    let activeId = localStorage.getItem(ACTIVE_STORAGE) || (chats[0] && chats[0].id) || null;
    let waiting = false;
    let abortCtrl = null;

    function loadChats() {
        try {
            const raw = localStorage.getItem(CHATS_STORAGE);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveChats() {
        try {
            localStorage.setItem(CHATS_STORAGE, JSON.stringify(chats.slice(0, 30)));
            if (activeId) localStorage.setItem(ACTIVE_STORAGE, activeId);
            else localStorage.removeItem(ACTIVE_STORAGE);
        } catch (e) { }
    }

    function getActiveChat() {
        return chats.find(c => c.id === activeId) || null;
    }

    function createNewChat() {
        if (waiting) return;
        stopSpeech();
        const emptyExisting = chats.find(c => !c.messages || c.messages.length === 0);
        if (emptyExisting) {
            activeId = emptyExisting.id;
        } else {
            const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
            chats.unshift({ id, title: "Նոր զրույց", messages: [], updatedAt: Date.now() });
            activeId = id;
        }
        saveChats();
        renderHistory();
        renderMessages();
        closeMobileSidebar();
        input.focus();
    }

    function deleteChat(id) {
        if (waiting && id === activeId) return;
        chats = chats.filter(c => c.id !== id);
        if (activeId === id) {
            activeId = chats[0] ? chats[0].id : null;
        }
        saveChats();
        renderHistory();
        renderMessages();
    }

    function renderHistory() {
        historyList.innerHTML = "";
        if (!chats.length) {
            const empty = document.createElement("div");
            empty.className = "ai-history-empty";
            empty.textContent = "Զրույցների պատմությունը դատարկ է";
            historyList.appendChild(empty);
            return;
        }
        chats.forEach(chat => {
            const item = document.createElement("div");
            item.className = "ai-history-item" + (chat.id === activeId ? " active" : "");

            const titleBtn = document.createElement("button");
            titleBtn.type = "button";
            titleBtn.className = "ai-history-title";
            titleBtn.textContent = chat.title || "Նոր զրույց";
            titleBtn.title = chat.title || "Նոր զրույց";
            titleBtn.addEventListener("click", () => {
                if (waiting) return;
                stopSpeech();
                activeId = chat.id;
                saveChats();
                renderHistory();
                renderMessages();
                closeMobileSidebar();
            });

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "ai-history-del";
            delBtn.textContent = "✕";
            delBtn.title = "Ջնջել զրույցը";
            delBtn.setAttribute("aria-label", "Ջնջել զրույցը");
            delBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                deleteChat(chat.id);
            });

            item.appendChild(titleBtn);
            item.appendChild(delBtn);
            historyList.appendChild(item);
        });
    }

    function escapeHtml(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatInline(text) {
        return text
            .replace(/`([^`]+)`/g, "<code>$1</code>")
            .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
            .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    }

    function renderMarkdown(raw) {
        const blocks = [];
        let safe = escapeHtml(raw || "");
        safe = safe.replace(/```([\s\S]*?)```/g, function (_, code) {
            const idx = blocks.length;
            blocks.push("<pre><code>" + code.replace(/^\n+|\n+$/g, "") + "</code></pre>");
            return "\x00CODEBLOCK" + idx + "\x00";
        });

        const lines = safe.split(/\r?\n/);
        const out = [];
        let listType = null;

        function closeList() {
            if (listType) {
                out.push("</" + listType + ">");
                listType = null;
            }
        }

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const codeMatch = line.match(/^\x00CODEBLOCK(\d+)\x00$/);
            if (codeMatch) {
                closeList();
                out.push(blocks[Number(codeMatch[1])]);
                continue;
            }
            if (!line.trim()) {
                closeList();
                continue;
            }
            const hMatch = line.match(/^#{1,4}\s+(.+)$/);
            if (hMatch) {
                closeList();
                out.push("<h4>" + formatInline(hMatch[1]) + "</h4>");
                continue;
            }
            const bqMatch = line.match(/^&gt;\s?(.*)$/);
            if (bqMatch) {
                closeList();
                out.push("<blockquote>" + formatInline(bqMatch[1]) + "</blockquote>");
                continue;
            }
            const ulMatch = line.match(/^\s*[-*•]\s+(.+)$/);
            if (ulMatch) {
                if (listType !== "ul") {
                    closeList();
                    listType = "ul";
                    out.push("<ul>");
                }
                out.push("<li>" + formatInline(ulMatch[1]) + "</li>");
                continue;
            }
            const olMatch = line.match(/^\s*\d+[.)]\s+(.+)$/);
            if (olMatch) {
                if (listType !== "ol") {
                    closeList();
                    listType = "ol";
                    out.push("<ol>");
                }
                out.push("<li>" + formatInline(olMatch[1]) + "</li>");
                continue;
            }
            closeList();
            out.push("<p>" + formatInline(line) + "</p>");
        }
        closeList();
        return out.join("").replace(/\x00CODEBLOCK(\d+)\x00/g, function (_, idx) {
            return blocks[Number(idx)] || "";
        });
    }

    let activeSpeakBtn = null;

    function stopSpeech() {
        if ("speechSynthesis" in window) {
            try { window.speechSynthesis.cancel(); } catch (e) { }
        }
        if (activeSpeakBtn) {
            activeSpeakBtn.textContent = "🔊 Լսել";
            activeSpeakBtn.classList.remove("speaking");
            activeSpeakBtn = null;
        }
    }

    function cleanTextForSpeech(raw) {
        return (raw || "")
            .replace(/```[\s\S]*?```/g, " ")
            .replace(/<br\s*\/?>/gi, ", ")
            .replace(/`([^`]+)`/g, "$1")
            .replace(/\*\*([^*]+)\*\*/g, "$1")
            .replace(/\*([^*]+)\*/g, "$1")
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/^>\s?/gm, "")
            .replace(/^[-*_]{3,}$/gm, "")
            .replace(/\|/g, ", ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function detectSpeechLang(text) {
        if (/[\u0531-\u058F]/.test(text)) return "hy-AM";
        if (/[\u0400-\u04FF]/.test(text)) return "ru-RU";
        return "en-US";
    }

    function toggleSpeak(text, btn) {
        if (!("speechSynthesis" in window)) {
            btn.textContent = "Անհասանելի է";
            setTimeout(() => { btn.textContent = "🔊 Լսել"; }, 1800);
            return;
        }
        if (activeSpeakBtn === btn) {
            stopSpeech();
            return;
        }
        stopSpeech();
        const spoken = cleanTextForSpeech(text);
        if (!spoken) return;

        const utter = new SpeechSynthesisUtterance(spoken);
        const lang = detectSpeechLang(spoken);
        utter.lang = lang;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const langPrefix = lang.split("-")[0];
        const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix));
        if (match) utter.voice = match;

        activeSpeakBtn = btn;
        btn.textContent = "⏹ Կանգնեցնել";
        btn.classList.add("speaking");

        utter.onend = () => {
            if (activeSpeakBtn === btn) stopSpeech();
        };
        utter.onerror = () => {
            if (activeSpeakBtn === btn) stopSpeech();
        };
        window.speechSynthesis.speak(utter);
    }

    function createMessageRow(msg, index, isLastAssistant) {
        const row = document.createElement("div");
        row.className = "ai-msg-row " + msg.role;

        if (msg.role === "assistant") {
            const avatar = document.createElement("div");
            avatar.className = "ai-msg-avatar";
            avatar.textContent = "✦";
            row.appendChild(avatar);
        }

        const body = document.createElement("div");
        body.className = "ai-msg-body";

        const bubble = document.createElement("div");
        bubble.className = "ai-bubble";
        if (msg.role === "assistant") {
            bubble.innerHTML = renderMarkdown(msg.content);
        } else {
            bubble.textContent = msg.content;
        }
        body.appendChild(bubble);

        if (msg.role === "assistant") {
            const actions = document.createElement("div");
            actions.className = "ai-msg-actions";

            const copyBtn = document.createElement("button");
            copyBtn.type = "button";
            copyBtn.className = "ai-msg-action-btn";
            copyBtn.textContent = "📋 Պատճենել";
            copyBtn.addEventListener("click", () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(msg.content).then(() => {
                        copyBtn.textContent = "✓ Պատճենված է";
                        setTimeout(() => { copyBtn.textContent = "📋 Պատճենել"; }, 1600);
                    }).catch(() => { });
                }
            });
            actions.appendChild(copyBtn);

            if ("speechSynthesis" in window) {
                const speakBtn = document.createElement("button");
                speakBtn.type = "button";
                speakBtn.className = "ai-msg-action-btn";
                speakBtn.textContent = "🔊 Լսել";
                speakBtn.addEventListener("click", () => toggleSpeak(msg.content, speakBtn));
                actions.appendChild(speakBtn);
            }

            if (isLastAssistant) {
                const regenBtn = document.createElement("button");
                regenBtn.type = "button";
                regenBtn.className = "ai-msg-action-btn";
                regenBtn.textContent = "↻ Կրկնել";
                regenBtn.addEventListener("click", () => regenerateLast());
                actions.appendChild(regenBtn);
            }
            body.appendChild(actions);
        }

        row.appendChild(body);
        return row;
    }

    function renderMessages() {
        const chat = getActiveChat();
        const msgs = chat && chat.messages ? chat.messages : [];
        box.innerHTML = "";

        if (!msgs.length) {
            welcome.hidden = false;
            box.hidden = true;
            return;
        }

        welcome.hidden = true;
        box.hidden = false;

        let lastAssistantIdx = -1;
        for (let i = msgs.length - 1; i >= 0; i--) {
            if (msgs[i].role === "assistant") {
                lastAssistantIdx = i;
                break;
            }
        }

        msgs.forEach((m, idx) => {
            box.appendChild(createMessageRow(m, idx, idx === lastAssistantIdx));
        });
        viewport.scrollTop = viewport.scrollHeight;
    }

    function appendTransientRow(role, htmlOrText, isTyping) {
        welcome.hidden = true;
        box.hidden = false;
        const row = document.createElement("div");
        row.className = "ai-msg-row " + role;

        if (role === "assistant") {
            const avatar = document.createElement("div");
            avatar.className = "ai-msg-avatar";
            avatar.textContent = "✦";
            row.appendChild(avatar);
        }

        const body = document.createElement("div");
        body.className = "ai-msg-body";
        const bubble = document.createElement("div");
        bubble.className = "ai-bubble";
        if (isTyping) {
            bubble.innerHTML = "<div class='ai-typing-dots'><span></span><span></span><span></span></div>";
        } else {
            bubble.textContent = htmlOrText;
        }
        body.appendChild(bubble);
        row.appendChild(body);
        box.appendChild(row);
        viewport.scrollTop = viewport.scrollHeight;
        return row;
    }

    const DEFAULT_MODELS = [
        { id: "openrouter/free", name: "OpenRouter Free (անվճար մոդելների երթուղի)", isFree: true }
    ];

    function loadCachedModels() {
        try {
            const raw = localStorage.getItem(MODELS_CACHE_STORAGE);
            const parsed = raw ? JSON.parse(raw) : null;
            return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_MODELS;
        } catch (e) {
            return DEFAULT_MODELS;
        }
    }

    let allModels = loadCachedModels();

    function renderTopModelList() {
        if (!topModelList) return;
        const storedModel = (localStorage.getItem(MODEL_STORAGE) || "openrouter/free").trim();
        const q = (topModelSearch ? topModelSearch.value : "").trim().toLowerCase();
        const filtered = allModels.filter(m =>
            !q || m.id.toLowerCase().includes(q) || (m.name || "").toLowerCase().includes(q)
        );

        topModelList.innerHTML = "";
        if (!filtered.length) {
            const empty = document.createElement("div");
            empty.className = "ai-model-empty";
            empty.textContent = "Մոդել չի գտնվել";
            topModelList.appendChild(empty);
            return;
        }

        filtered.forEach(m => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ai-model-option" + (m.id === storedModel ? " selected" : "");
            btn.setAttribute("role", "option");
            btn.setAttribute("aria-selected", m.id === storedModel ? "true" : "false");
            btn.title = m.id;

            const nameSpan = document.createElement("span");
            nameSpan.className = "ai-model-opt-name";
            nameSpan.textContent = m.name || m.id;
            btn.appendChild(nameSpan);

            if (m.isFree) {
                const badge = document.createElement("span");
                badge.className = "ai-model-opt-badge";
                badge.textContent = "Free";
                btn.appendChild(badge);
            }

            btn.addEventListener("click", () => {
                localStorage.setItem(MODEL_STORAGE, m.id);
                syncModelsUI();
                closeModelDropdown();
            });
            topModelList.appendChild(btn);
        });
    }

    function syncModelsUI() {
        const storedModel = (localStorage.getItem(MODEL_STORAGE) || "openrouter/free").trim();
        const active = allModels.find(m => m.id === storedModel) || allModels[0];
        if (currentModelLabel && active) {
            currentModelLabel.textContent = active.name || active.id;
        }
        renderTopModelList();
    }

    function openModelDropdown() {
        if (!modelDropdown) return;
        modelDropdown.hidden = false;
        if (modelPickerBtn) modelPickerBtn.setAttribute("aria-expanded", "true");
        if (topModelSearch) {
            topModelSearch.value = "";
            renderTopModelList();
            setTimeout(() => topModelSearch.focus(), 20);
        }
    }

    function closeModelDropdown() {
        if (!modelDropdown) return;
        modelDropdown.hidden = true;
        if (modelPickerBtn) modelPickerBtn.setAttribute("aria-expanded", "false");
    }

    async function fetchOpenRouterModels(apiKey) {
        const key = (apiKey || "").trim();
        if (!key) return false;
        setStatus("Բեռնվում են OpenRouter-ի մոդելները…", false);
        try {
            const res = await fetch("https://openrouter.ai/api/v1/models", {
                headers: { "Authorization": "Bearer " + key }
            });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const payload = await res.json();
            const list = Array.isArray(payload && payload.data) ? payload.data : [];
            if (!list.length) throw new Error("Ցանկը դատարկ է");

            const mapped = list
                .filter(m => m && m.id)
                .map(m => {
                    const p = m.pricing || {};
                    const isFree = m.id === "openrouter/free" ||
                        m.id.endsWith(":free") ||
                        (String(p.prompt) === "0" && String(p.completion) === "0");
                    return { id: m.id, name: m.name || m.id, isFree };
                });

            mapped.sort((a, b) => {
                if (a.id === "openrouter/free") return -1;
                if (b.id === "openrouter/free") return 1;
                if (a.isFree !== b.isFree) return a.isFree ? -1 : 1;
                return a.name.localeCompare(b.name);
            });

            if (!mapped.some(m => m.id === "openrouter/free")) {
                mapped.unshift({ id: "openrouter/free", name: "OpenRouter Free (անվճար մոդելների երթուղի)", isFree: true });
            }

            allModels = mapped;
            try { localStorage.setItem(MODELS_CACHE_STORAGE, JSON.stringify(allModels)); } catch (e) { }
            syncModelsUI();
            setStatus("Հաստատվեց։ Բեռնվեց " + allModels.length + " մոդել OpenRouter-ից։", false);
            return true;
        } catch (err) {
            setStatus("Չհաջողվեց բեռնել մոդելները (" + ((err && err.message) || "սխալ") + ")։", true);
            return false;
        }
    }

    keyInput.value = localStorage.getItem(KEY_STORAGE) || "";
    syncModelsUI();

    function openSettings() {
        settingsModal.hidden = false;
        setStatus("");
        const currentKey = (localStorage.getItem(KEY_STORAGE) || "").trim();
        if (currentKey && allModels.length <= 1) {
            fetchOpenRouterModels(currentKey);
        }
        setTimeout(() => keyInput.focus(), 30);
    }

    function closeSettings() {
        settingsModal.hidden = true;
    }

    openSettingsBtns.forEach(btn => {
        if (btn) btn.addEventListener("click", openSettings);
    });
    if (closeSettingsBtn) closeSettingsBtn.addEventListener("click", closeSettings);
    settingsModal.addEventListener("click", (e) => {
        if (e.target === settingsModal) closeSettings();
    });

    if (toggleKeyVis) {
        toggleKeyVis.addEventListener("click", () => {
            keyInput.type = keyInput.type === "password" ? "text" : "password";
        });
    }

    if (modelPickerBtn) {
        modelPickerBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (modelDropdown && modelDropdown.hidden) openModelDropdown();
            else closeModelDropdown();
        });
    }

    if (topModelSearch) {
        topModelSearch.addEventListener("input", renderTopModelList);
        topModelSearch.addEventListener("click", (e) => e.stopPropagation());
    }

    document.addEventListener("click", (e) => {
        if (modelPicker && !modelPicker.contains(e.target)) {
            closeModelDropdown();
        }
    });

    function setStatus(text, isError) {
        status.textContent = text;
        status.style.color = isError ? "var(--de)" : "var(--mu)";
    }

    saveBtn.addEventListener("click", async () => {
        const key = keyInput.value.trim();
        if (!key) {
            setStatus("Մուտքագրիր OpenRouter API Key-ը։", true);
            keyInput.focus();
            return;
        }
        localStorage.setItem(KEY_STORAGE, key);
        if (!localStorage.getItem(MODEL_STORAGE)) {
            localStorage.setItem(MODEL_STORAGE, "openrouter/free");
        }
        syncModelsUI();
        const ok = await fetchOpenRouterModels(key);
        if (ok) setTimeout(closeSettings, 650);
    });

    deleteBtn.addEventListener("click", () => {
        localStorage.removeItem(KEY_STORAGE);
        localStorage.removeItem(MODELS_CACHE_STORAGE);
        keyInput.value = "";
        allModels = DEFAULT_MODELS;
        syncModelsUI();
        setStatus("API Key-ը ջնջվեց։", false);
    });

    // Sidebar toggle (desktop collapse + mobile drawer)
    function closeMobileSidebar() {
        shell.classList.remove("mobile-sidebar-open");
    }

    sidebarToggle.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            shell.classList.toggle("mobile-sidebar-open");
        } else {
            shell.classList.toggle("sidebar-collapsed");
        }
    });

    if (sidebarClose) sidebarClose.addEventListener("click", closeMobileSidebar);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    newChatBtn.addEventListener("click", createNewChat);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (!settingsModal.hidden) closeSettings();
            closeModelDropdown();
            closeMobileSidebar();
        }
    });

    function setWaitingState(isWaiting) {
        waiting = isWaiting;
        sendBtn.hidden = isWaiting;
        stopBtn.hidden = !isWaiting;
        input.disabled = isWaiting;
        if (!isWaiting) {
            updateSendButtonState();
        }
    }

    function updateSendButtonState() {
        sendBtn.disabled = !input.value.trim() || waiting;
    }

    if (stopBtn) {
        stopBtn.addEventListener("click", () => {
            if (abortCtrl) abortCtrl.abort();
        });
    }

    async function sendPrompt(questionText, isRegenerate) {
        const question = (questionText || "").trim();
        if (!question && !isRegenerate) return;
        if (waiting) return;

        const apiKey = (localStorage.getItem(KEY_STORAGE) || "").trim();
        if (!apiKey) {
            appendTransientRow("error", "Նախ բացիր ⚙ կարգավորումները և ավելացրու OpenRouter API Key-ը։", false);
            openSettings(false);
            return;
        }

        let chat = getActiveChat();
        if (!chat) {
            const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
            chat = { id, title: "Նոր զրույց", messages: [], updatedAt: Date.now() };
            chats.unshift(chat);
            activeId = id;
        }

        if (!isRegenerate) {
            if (chat.messages.length === 0) {
                chat.title = question.length > 36 ? question.slice(0, 36) + "…" : question;
            }
            chat.messages.push({ role: "user", content: question });
            chat.updatedAt = Date.now();
            input.value = "";
            input.style.height = "auto";
        }

        saveChats();
        renderHistory();
        renderMessages();

        const model = (localStorage.getItem(MODEL_STORAGE) || "openrouter/free").trim();
        const apiMessages = chat.messages.slice(-16).map(m => ({ role: m.role, content: m.content }));
        let lastUserIdx = -1;
        for (let i = apiMessages.length - 1; i >= 0; i--) {
            if (apiMessages[i].role === "user") {
                lastUserIdx = i;
                break;
            }
        }
        const lastText = lastUserIdx >= 0 ? apiMessages[lastUserIdx].content : "";
        let systemContent = SYSTEM_PROMPT + " Reply STRICTLY in the exact language of the user's latest message.";
        if (/[\u0531-\u058F]/.test(lastText)) {
            systemContent = "Դու կրթական օգնական ես, որը բացատրում է, թե ինչպես են կառուցված և գործում ֆաշիզմն ու նացիզմը որպես քաղաքական գաղափարախոսություններ և տոտալիտար համակարգեր (պետություն, ռասայական տեսություն, առաջնորդի պաշտամունք, քարոզչություն, գաղտնի ոստիկանություն, տնտեսություն, Հոլոքոստ)։ ՊԱՐՏԱԴԻՐ ՊԱՀԱՆՋ՝ պատասխանիր ՄԻԱՅՆ հայերենով (հայատառ)։ Երբեք մի օգտագործիր գերմաներեն, ռուսերեն կամ անգլերեն նախադասություններ։ Always reply strictly and exclusively in Armenian (հայերեն).";
            apiMessages[lastUserIdx] = {
                role: "user",
                content: lastText + "\n\n(Պատասխանիր միայն հայերենով՝ հայատառ։)"
            };
        } else if (/[\u0400-\u04FF]/.test(lastText)) {
            systemContent = SYSTEM_PROMPT + " ОБЯЗАТЕЛЬНОЕ ТРЕБОВАНИЕ: Отвечай СТРОГО и ТОЛЬКО на русском языке. Reply ONLY in Russian.";
        }

        setWaitingState(true);
        const typingRow = appendTransientRow("assistant", "", true);
        abortCtrl = new AbortController();

        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                signal: abortCtrl.signal,
                headers: {
                    "Authorization": "Bearer " + apiKey,
                    "Content-Type": "application/json",
                    "HTTP-Referer": location.origin,
                    "X-OpenRouter-Title": "Historical Guide - Fascism and Nazism"
                },
                body: JSON.stringify({
                    model,
                    messages: [{ role: "system", content: systemContent }, ...apiMessages],
                    temperature: 0.4,
                    max_tokens: 4000
                })
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                let message = data && data.error && data.error.message ? data.error.message : ("HTTP " + response.status);
                if (response.status === 401) message = "API Key-ը սխալ է կամ անվավեր։ Ստուգիր կարգավորումներում։";
                if (response.status === 402) message = "Այս մոդելի համար հաշվի մնացորդը բավարար չէ։ Փորձիր անվճար մոդել։";
                if (response.status === 429) message = "Հարցումների սահմանաչափը լրացել է։ Սպասիր և փորձիր կրկին։";
                throw new Error(message);
            }

            const choice = data && data.choices && data.choices[0];
            if (choice && choice.error && choice.error.message) {
                throw new Error(choice.error.message);
            }
            const msgObj = choice && choice.message ? choice.message : {};
            const content = msgObj.content;
            let answer = typeof content === "string"
                ? content
                : Array.isArray(content) ? content.map(x => (x && x.text) || "").join("") : "";

            if (!answer.trim()) {
                if (choice && choice.finish_reason === "length") {
                    throw new Error("Մոդելը չհասցրեց ավարտել պատասխանը։ Ընտրիր ավելի հզոր մոդել (օր.՝ Gemini, GPT, Claude կամ Llama)։");
                }
                throw new Error("Այս մոդելը դատարկ պատասխան է ուղարկել։ Ընտրիր այլ մոդել (օր.՝ Gemini, GPT, Claude կամ Llama)։");
            }

            typingRow.remove();
            chat.messages.push({ role: "assistant", content: answer.trim() });
            chat.updatedAt = Date.now();
            saveChats();
            renderMessages();
        } catch (error) {
            typingRow.remove();
            if (error && error.name === "AbortError") {
                appendTransientRow("error", "Հարցումը կանգնեցվեց։", false);
            } else {
                appendTransientRow("error", "Չհաջողվեց ստանալ պատասխան։ " + ((error && error.message) || "Ստուգիր ինտերնետային կապը և API կարգավորումները։"), false);
            }
        } finally {
            abortCtrl = null;
            setWaitingState(false);
            input.focus();
        }
    }

    function regenerateLast() {
        const chat = getActiveChat();
        if (!chat || waiting || !chat.messages.length) return;
        if (chat.messages[chat.messages.length - 1].role === "assistant") {
            chat.messages.pop();
        }
        if (!chat.messages.length || chat.messages[chat.messages.length - 1].role !== "user") {
            saveChats();
            renderMessages();
            return;
        }
        sendPrompt("", true);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        sendPrompt(input.value, false);
    });

    input.addEventListener("input", () => {
        input.style.height = "auto";
        input.style.height = Math.min(input.scrollHeight, 150) + "px";
        updateSendButtonState();
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (input.value.trim()) form.requestSubmit();
        }
    });

    panel.querySelectorAll("[data-question]").forEach(btn => {
        btn.addEventListener("click", () => {
            sendPrompt(btn.getAttribute("data-question") || "", false);
        });
    });

    // Initial render
    renderHistory();
    renderMessages();
    updateSendButtonState();
})();
