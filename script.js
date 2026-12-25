
var audio = new Audio('sentmessage.mp3');
var contactString = "<div class='social'> <a target='_blank' href='tel:+917222919601'> <div class='socialItem' id='call'><img class='socialItemI' src='phone.svg'/><label class='number'>7222919601</label></div> </a> <a href='mailto:sabaanjum9880@gmail.com'> <div class='socialItem'><img class='socialItemI' src='gmail.svg' alt=''></div> </a> <a target='_blank' href='https://github.com/sabaanjum03'> <div class='socialItem'><img class='socialItemI' src='github.svg' alt=''></div> </a> <a target='_blank' href='https://wa.me/7222919601'> <div class='socialItem'><img class='socialItemI' src='whatsapp.svg' alt=''></div> </a> </div>";
// var resumeString = "<img src='resumeThumbnail.png' class='resumeThumbnail'><div class='downloadSpace'><div class='pdfname'><img src='pdf.png'><label>saba_anjum_cv.pdf</label></div><a href='saba_anjum_cv.pdf' download='saba_anjum_cv.pdf'><img class='download' src='downloadIcon.svg'></a></div>";

var resumeString = `
<div class="resumeCard">
    <img src="resumeThumbnail.png" class="resumeThumbnail" alt="Resume preview">

    <div class="downloadSpace">
        <div class="pdfname">
            <img src="pdf.png" alt="PDF">
            <label title="saba_anjum_cv.pdf">saba_anjum_cv.pdf</label>
        </div>

        <a href="saba_anjum_cv.pdf"
           download="saba_anjum_cv.pdf"
           class="downloadLink"
           aria-label="Download resume">
            <img class="download" src="downloadIcon.svg" alt="Download">
        </a>
    </div>
</div>
`;


var addressString = "<div class='mapview'><iframe src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.037368091177!2d81.3392658!3d21.1685561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddd60354f7d9%3A0x2d2ba91f9aa620b!2sBhilai%2C%20Chhattisgarh%2C%20India!5e0!3m2!1sen!2sus!4v1695042358987!5m2!1sen!2sus' class='map' allowfullscreen='' loading='lazy' referrerpolicy='no-referrer-when-downgrade'></iframe></div><label class='add'><address>B.S.P Market Shop no. 14<br>Maroda Sector<br>Bhilai, Chhattisgarh, INDIA 490006</address>";

;
function startFunction() {
    setLastSeen();
    waitAndResponce("intro");
}

// function setLastSeen() {
//     var date = new Date();
//     var lastSeen = document.getElementById("lastseen");
//     lastSeen.innerText = "last seen today at " + date.getHours() + ":" + date.getMinutes()
// }


function setLastSeen() {

    var date = new Date();

    var lastSeen = document.getElementById("lastseen");

    lastSeen.innerText = "last seen today at " + formatTime(date);

}


function formatTime(date) {

    var hours = date.getHours();
    var minutes = String(date.getMinutes()).padStart(2, "0");

    var ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = String(hours).padStart(2, "0");

    return hours + ":" + minutes + " " + ampm;
}


function closeFullDP() {
    var x = document.getElementById("fullScreenDP");
    if (x.style.display === 'flex') {
        x.style.display = 'none';
    } else {
        x.style.display = 'flex';
    }
}

function openFullScreenDP() {
    var x = document.getElementById("fullScreenDP");
    if (x.style.display === 'flex') {
        x.style.display = 'none';
    } else {
        x.style.display = 'flex';
    }
}


function isEnter(event) {
    if (event.keyCode == 13) {
        sendMsg();
    }
}

function sendMsg() {
    var input = document.getElementById("inputMSG");
    var ti = input.value;
    if (input.value == "") {
        return;
    }
    var date = new Date();
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    // dateLabel.innerText = date.getHours() + ":" + date.getMinutes();
    dateLabel.innerText = formatTime(date);
    myDiv.setAttribute("class", "sent");
    greendiv.setAttribute("class", "green");
    dateLabel.setAttribute("class", "dateLabel");
    greendiv.innerText = input.value;
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    setTimeout(function () { waitAndResponce(ti) }, 1500);
    input.value = "";
    playSound();
}

function waitAndResponce(inputText) {
    var lastSeen = document.getElementById("lastseen");
    lastSeen.innerText = "typing...";
    switch (inputText.toLowerCase().trim()) {
        case "intro":

setTimeout(() => {
    sendTextMessage(
        "Hello there 👋🏻,<br><br>" +

        "My name is <span class='bold'><a class='alink'>SABA ANJUM</a></span>.<br><br>" +

        "I completed my <span class='bold'>B.Tech in Computer Science and Engineering</span> from <span class='bold'>Krishna Engineering College, Bhilai</span> in August 2026.<br><br>" +

        "I am currently enrolled in the <span class='bold'>Data Science Program at AnalytixLabs</span> and have internship experience as a <span class='bold'>Software Developer Intern at Secure Your Hacks</span>.<br><br>" +

        "I am open to opportunities in software development and data analytics.<br><br>" +

        "Type <span class='bold'>'help'</span> to know more about me."
    );
}, 2000);


            
            break;
        case "help":
            sendTextMessage("<span class='sk'>Send a keyword to know more about me...<br><br><span class='bold'>'linkedin'</span> - to visit my LinkedIn profile<br><span class='bold'>'skills'</span> - to know my technical skills<br><span class='bold'>'resume'</span> - to download my resume<br><span class='bold'>'education'</span> - to view my education details<br><span class='bold'>'certificates'</span> - to view my certificates<br><span class='bold'>'address'</span> - to view my location<br><span class='bold'>'contact'</span> - to get my contact details<br><span class='bold'>'projects'</span> - to explore my projects<br><span class='bold'>'clear'</span> - to clear the conversation<br><span class='bold'>'about'</span> - to know about this website</span>"

            );
            
            break;

            
        case "resume":
            sendTextMessage(resumeString);
            break;
        case "skills":
            sendTextMessage("<span class='sk'><strong>Technical Skills</strong><br><br><span class='bold'>Programming:</span><br>Python, JavaScript<br><br><span class='bold'>Data Analysis:</span><br>Pandas, NumPy, SQL, Excel, Power BI<br><br><span class='bold'>Machine Learning:</span><br>Scikit-learn, Logistic Regression, KNN, Naive Bayes, Decision Tree, SVM<br><br><span class='bold'>Data Visualization:</span><br>Power BI, Excel<br><br><span class='bold'>Web Development:</span><br>React.js, React Native, Flask, HTML, CSS<br><br><span class='bold'>Tools:</span><br>Git, GitHub, VS Code, Postman</span>");
            break;
        case "linkedin":

    sendTextMessage(`
        <span class="sk">
            You can connect with me on LinkedIn.

            <br><br>

            <a class="alink"
               href="https://www.linkedin.com/in/saba-dev02/"
               target="_blank">
                <strong>Visit My LinkedIn Profile ↗</strong>
            </a>
        </span>
    `);
    break;

            
        case "education":
             sendTextMessage(`
                <div style="font-family: Arial, sans-serif; line-height: 1.6; padding: 15px;">

            <h3>🎓 Education </h3>

            <p>
                <strong>B.Tech - Computer Science and Engineering</strong>
                <br>
                Krishna Engineering College, Bhilai
                <br>
                Graduated: August 2026
            </p>

            <hr>

            <p>
                <strong>Data Science Program</strong>
                <br>
                AnalytixLabs
                <br>
                Currently Enrolled
            </p>

            <hr>

            <strong>🏆 Certifications</strong>

            <ul>
                <li>Certified Data Analyst - AnalytixLabs</li>
                <li>NASSCOM Certification</li>
            </ul>

        </div>
                 
               
                `);
             break;
        case "certificates":
        case "certificate":
             sendTextMessage(`
        <div class="sk">

            <h3>Key Certificates</h3>

            <strong>1. Software Developer Internship Certificate</strong>
            <br>
            Issued by: Secure Your Hacks
            <br><br>
            <img src="Internship_certificate.jpeg"
                 alt="Internship Certificate"
                 style="width:100%;max-width:400px;border-radius:8px;">
            <br>
            <a href="Internship_certificate.jpeg" target="_blank">
                View Certificate
            </a>

            <hr>

            <strong>2. AnalytixLabs Certificate</strong>
            <br>
            Issued by: AnalytixLabs
            <br><br>
            <img src="ALAB_CERTIFICATE_page-0001.jpg"
                 alt="AnalytixLabs Certificate"
                 style="width:100%;max-width:400px;border-radius:8px;">
            <br>
            <a href="ALAB_CERTIFICATE_page-0001.jpg" target="_blank">
                View Certificate
            </a>

            <hr>

            <strong>3. NASSCOM Certificate</strong>
            <br>
            Issued by: NASSCOM
            <br><br>
            <img src="SABA_ANJUM_CERTIFICATE_page-0001.jpg"
                 alt="NASSCOM Certificate"
                 style="width:100%;max-width:400px;border-radius:8px;">
            <br>
            <a href="SABA_ANJUM_CERTIFICATE_page-0001.jpg" target="_blank">
                View Certificate
            </a>

        </div>
    `);

           
        break;

        case "address":
            sendTextMessage(addressString);
            break;
        
        case "clear":
            clearChat();
            break;
        case "about":
            sendTextMessage("🛠️💻 This portfolio website is built using HTML, CSS and JavaScript from SCRATCH!<br><br>👨🏻‍💻 Designed and Developed by <a class='alink' target='_blank' href='https:\/\/instagram.com/vinayak_patil_09/'><span class='bold'>Saba Anjum</a> with ❤️</span>");
            break;
        case "contact":
            sendTextMessage(contactString);
            break;
        case "projects":
            sendTextMessage("You want to check my projects? Then just jump into my Github Account.<br><br><div class='social'><a target='_blank' href='https://github.com/sabaanjum03'> <div class='socialItem'><img class='socialItemI' src='github.svg' alt=''></div> </a></div>");
            break;
        case "new":
            sendTextMessage(addressString);
            break;
        default:
            setTimeout(() => {
                sendTextMessage("Hey I couldn't catch you...😢<br>Send 'help' to know more about usage.");
            }, 2000);
            break;
    }



}

function clearChat() {
    document.getElementById("listUL").innerHTML = "";
    waitAndResponce('intro');
}



function sendTextMessage(textToSend) {
    setTimeout(setLastSeen, 1000);
    var date = new Date();
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    dateLabel.setAttribute("id", "sentlabel");
    dateLabel.id = "sentlabel";
    // dateLabel.innerText = date.getHours() + ":" + date.getMinutes();
    dateLabel.innerText = formatTime(date);
    myDiv.setAttribute("class", "received");
    greendiv.setAttribute("class", "grey");
    greendiv.innerHTML = textToSend;
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    playSound();
}


function sendResponse() {
    setTimeout(setLastSeen, 1000);
    var date = new Date();
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    dateLabel.innerText = date.getHours() + ":" + date.getMinutes();
    myDiv.setAttribute("class", "received");
    greendiv.setAttribute("class", "grey");
    dateLabel.setAttribute("class", "dateLabel");
    greendiv.innerText = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. ";
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    playSound();
}

function playSound() {
    audio.play();
}



