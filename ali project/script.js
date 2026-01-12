// ==========================================
// 1. STAYL (CSS)
// ==========================================
const style = document.createElement('style');
style.textContent = `
    body { font-family: 'Segoe UI', sans-serif; margin: 0; background: #f4f7f6; color: #333; }
    header { background: white; padding: 20px; text-align: center; border-bottom: 3px solid #4b68e7; }
    nav { background: #4b68e7; padding: 15px; display: flex; justify-content: center; gap: 20px; position: sticky; top: 0; z-index: 1000; }
    nav a { color: white; text-decoration: none; font-weight: bold; cursor: pointer; padding: 8px 12px; border-radius: 5px; }
    nav a:hover { background: rgba(255,255,255,0.3); }
    main { max-width: 900px; margin: 30px auto; padding: 20px; }
    .kaadh { background: white; padding: 25px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 30px; position: relative; }
    .badge-tirada { background: #ffeb3b; color: #c05858ff; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; position: absolute; top: 20px; right: 20px; }
    pre { background: #1e1e1e; color: #4fc1ff; padding: 15px; border-radius: 8px; overflow-x: auto; font-size: 14px; position: relative; margin: 15px 0; white-space: pre-wrap; border-left: 4px solid #28a745; }
    .run-btn { background: #28a745; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; float: right; font-weight: bold; }
    .profile-img { width: 150px; height: 150px; border-radius: 50%; object-fit: cover; border: 4px solid #4b68e7; }
    .info-tag { display: inline-block; background: #eef2ff; color: #4b68e7; padding: 5px 15px; border-radius: 20px; font-size: 14px; font-weight: bold; margin: 5px; }
    .gmail-box { background: #f9f9f9; padding: 10px; border-radius: 8px; border-left: 5px solid #d44638; margin: 15px 0; font-weight: bold; }
    .about-links a { display: inline-block; background: #4b68e7; color: white; text-decoration: none; padding: 10px 15px; border-radius: 8px; margin: 5px; font-size: 14px; transition: 0.3s; }
    .about-links a:hover { background: #354eb3; }
    footer { background: #333; color: white; padding: 20px; text-align: center; margin-top: 40px; }
`;
document.head.appendChild(style);

// ==========================================
// 2. DATA (Chapters 7, 8, 9)
// ==========================================
const chapterData = [
    { 
        title: "Chapter 7: Objects", 
        count: 16,
        examples: [
            "const user = {name: 'Ali', age: 25}; alert('1. Name: ' + user.name);",
            "const user = {name: 'Ali'}; alert('2. Square: ' + user['name']);",
            "const user = {name: 'Ali'}; user.city = 'Mogadishu'; alert('3. Add: ' + user.city);",
            "const user = {name: 'Ali', age: 20}; user.age = 22; alert('4. Update Age: ' + user.age);",
            "const user = {name: 'Ali', greet: function() { return '5. Hello ' + this.name; }}; alert(user.greet());",
            "function Person(n) { this.name = n; } const p = new Person('Ali'); alert('6. Constructor: ' + p.name);",
            "function Person(n) { this.name = n; } Person.prototype.sayHi = function() { return '7. Hi ' + this.name; }; const x = new Person('Ali'); alert(x.sayHi());",
            "class Student { constructor(n) { this.name = n; } show() { return '8. Class: ' + this.name; } } const s = new Student('Ali'); alert(s.show());",
            "const car = {brand: 'Toyota', year: 2022}; console.log(car); alert('9. For..in: Check Console!');",
            "const obj = {a: 1, b: 2}; alert('10. Keys: ' + Object.keys(obj));",
            "const obj = {a: 1, b: 2}; alert('11. Values: ' + Object.values(obj));",
            "const obj = {name: 'Ali'}; alert('12. Entries: ' + JSON.stringify(Object.entries(obj)));",
            "const obj = {name: 'Ali', temp: 100}; delete obj.temp; alert('13. Delete: ' + JSON.stringify(obj));",
            "const obj = {name: 'Ali'}; alert('14. HasOwn: ' + obj.hasOwnProperty('name'));",
            "const json = '{\"name\":\"Ali\"}'; const obj = JSON.parse(json); alert('15. Parse: ' + obj.name);",
            "const obj = {name: 'Ali', id: 'CS1501188'}; alert('16. Stringify: ' + JSON.stringify(obj));"
        ]
    },
    { 
        title: "Chapter 8: DOM", 
        count: 10,
        examples: [
            "document.body.style.backgroundColor = '#d1e7dd'; alert('1. BG Changed');",
            "document.querySelector('h1').textContent = 'Ali Cumar Dashboard'; alert('2. Title Changed');",
            "const p = document.createElement('p'); p.textContent = 'New Paragraph by Ali'; document.body.appendChild(p); alert('3. Element Created');",
            "document.querySelector('header').style.borderBottom = '10px solid #28a745'; alert('4. Header Border');",
            "document.body.style.fontFamily = 'Courier New'; alert('5. Font Changed');",
            "document.querySelector('.profile-img').style.border = '5px solid gold'; alert('6. Profile Border');",
            "document.querySelector('nav').style.background = '#333'; alert('7. Nav Darkened');",
            "document.title = 'Ali JS Project'; alert('8. Browser Title Changed');",
            "document.body.style.fontSize = '20px'; alert('9. Font Size Increased');",
            "document.querySelector('footer').innerHTML = '<h3>Ali Project 2025</h3>'; alert('10. Footer Updated');"
        ]
    },
    { 
        title: "Chapter 9: Events", 
        count: 25,
        examples: [
            "alert('1. Click: Ali, waad riixday!');",
            "const n = prompt('2. Prompt: Magacaa Ali?'); alert('Haye ' + n);",
            "confirm('3. Confirm: Ma hubtaa Ali?');",
            "alert('4. Welcome: Ku soo dhawaaw!');",
            "document.body.style.background = 'lightblue'; alert('5. Action: Background waa buluug!');",
            "alert('6. Screen: Width-kaagu waa ' + screen.width);",
            "alert('7. Info: Browser-kaagu waa ' + navigator.userAgent.slice(0,20));",
            "const r = Math.floor(Math.random()*100); alert('8. Random: ' + r);",
            "alert('9. Time: ' + new Date().toLocaleTimeString());",
            "alert('10. Ali: Xogtaada waa sax!');",
            "alert('11. Event: Mouse click detected!');",
            "alert('12. Status: Online mode active!');",
            "alert('13. Memory: Cache cleared!');",
            "alert('14. Security: ID CS1501188 is valid!');",
            "alert('15. Note: JavaScript is fun!');",
            "alert('16. System: File saved successfully!');",
            "alert('17. App: Ali Application running!');",
            "alert('18. Math: 10 + 20 = ' + (10+20));",
            "alert('19. Alert: Notification sent!');",
            "alert('20. Update: Content refreshed!');",
            "alert('21. Keyboard: Ready to type!');",
            "alert('22. Page: Ali Cumar Portfolio!');",
            "alert('23. Success: Test passed!');",
            "alert('24. Logic: Boolean is true!');",
            "alert('25. Final: 25 Examples done!');"
        ]
    }
];

// ==========================================
// 3. UI GENERATION
// ==========================================
const h = document.createElement("header"); h.innerHTML = "<h1>waa chapters oo dhan</h1>"; document.body.appendChild(h);
const n = document.createElement("nav");
[{n:"HOME",i:"home"},{n:"CHAPTERS",i:"chapters"},{n:"ABOUT",i:"about"},{n:"CONTACT",i:"contact"}].forEach(m => {
    const a = document.createElement("a"); a.textContent=m.n; a.onclick=()=>loadPage(m.i); n.appendChild(a);
});
document.body.appendChild(n);
const mainArea = document.createElement("main"); document.body.appendChild(mainArea);

function loadPage(page) {
    mainArea.innerHTML = "";
    if (page === "home") {
        mainArea.innerHTML = `<div class="kaadh" style="text-align:center;"><h1>Ku soo dhawaaw</h1><p>Mashruuca JavaScript - Batch 15</p></div>`;
    } 
    else if (page === "chapters") {
        chapterData.forEach(ch => {
            const div = document.createElement("div"); div.className = "kaadh";
            div.innerHTML = `<span class="badge-tirada">${ch.count} Ex</span><h2>${ch.title}</h2><hr>`;
            ch.examples.forEach((ex, idx) => {
                const pre = document.createElement("pre"); pre.textContent = ex;
                const btn = document.createElement("button"); btn.className="run-btn"; btn.textContent="Run ▶";
                btn.onclick = () => { try { eval(ex); } catch(e) { alert("Error: " + e); } };
                pre.prepend(btn); div.appendChild(pre);
            });
            mainArea.appendChild(div);
        });
    }
    else if (page === "about") {
        mainArea.innerHTML = `
            <div class="kaadh" style="text-align: center;">
                <img src="WhatsApp Image 2025-12-30 at 08.20.18.jp.jpeg" class="profile-img">
                
                <h2>Ali Cumar Mahamud</h2>
                <div><span class="info-tag">ID: CS1501188</span><span class="info-tag">Batch 15</span></div>
                <div class="gmail-box"> calicadaawe846@gmail.com</div>
                <div class="skills-box">design,teacher math,</div>
                <p>Arday bartay JavaScript Chapters 7, 8, iyo 9.</p>
                <div class="about-links">
                    <a href="https://erc.ae/our-brands/" target="_blank"> water Project</a>
                    <a href="https://www.ijaabowater.so/" target="_blank"> water Project</a>
                </div>
            </div>`;
    }
    else if (page === "contact") {
        mainArea.innerHTML = `<div class="kaadh"><h2>Contact Me</h2><p>Email: calicadaawe846@gmail.com</p><p>Phone: +252 617641724</p></div>`;
    }
}
loadPage("home");