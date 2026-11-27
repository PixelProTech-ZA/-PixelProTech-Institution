// Source of truth for the Stage 1 seed. Run gen-seed.js to produce seed.sql.
// Body markup: "## " heading, "- " bullet, "> " key-term callout, blank line = new paragraph.

const schools = [
  ["S01", "Digital Intelligence & Computer Science", "How machines work, and how to make them work for you.", "live"],
  ["S02", "Business & Commerce", "Run, fund and grow something that lasts.", "structured"],
  ["S03", "Administration & Office Operations", "The craft that keeps every organisation moving.", "structured"],
  ["S04", "Mathematics & Sciences", "Numbers, nature and the habit of proof.", "structured"],
  ["S05", "Languages & Communication", "Say it clearly, in the language people trust.", "structured"],
  ["S06", "Engineering & Technical Sciences", "Build, measure, repair, make safe.", "structured"],
  ["S07", "Health & Human Sciences", "Understand the body and the people inside it.", "structured"],
  ["S08", "Creative Industries & Digital Media", "Sound, image, motion, story.", "structured"],
  ["S09", "Law, Governance & Civic Education", "Know the rules that shape your life.", "structured"],
  ["S10", "Professional & Career Development", "Be ready before the opportunity arrives.", "structured"],
];

const subjectsBySchool = {
  S01: ["Basic computer literacy","Computer hardware","Operating systems","Windows and Linux fundamentals","File and folder management","Microsoft Word","Microsoft Excel","Microsoft PowerPoint","Microsoft Outlook","Email and internet usage","Digital communication","Data capture","Database fundamentals","Computer networking","Cybersecurity","Cloud computing","Artificial intelligence literacy","Programming fundamentals","Web development","Software development","IT support","Computer troubleshooting","Information systems","Data analytics"],
  S02: ["Business studies","Business management","Entrepreneurship","Economics","Financial literacy","Accounting","Bookkeeping","Business mathematics","Marketing","Sales management","Business communication","Operations management","Supply chain fundamentals","Procurement","Business planning","Financial management","Small business development"],
  S03: ["Office administration","Administrative procedures","Data capture","Records management","Filing systems","Document management","Reception operations","Customer service","Business correspondence","Report writing","Meeting administration","Scheduling","Human resource administration","Payroll fundamentals","Inventory administration","Office productivity","Professional workplace conduct"],
  S04: ["Primary mathematics","Intermediate mathematics","Advanced mathematics","Algebra","Geometry","Trigonometry","Calculus","Statistics","Probability","Physics","Chemistry","Biology","Environmental science","Scientific reasoning","Laboratory theory","Applied mathematics"],
  S05: ["English","Afrikaans","isiZulu","isiXhosa","Sesotho","Setswana","Other African languages","International languages","Grammar","Reading comprehension","Academic writing","Business writing","Public speaking","Presentation skills","Professional communication","Translation fundamentals"],
  S06: ["Electrical engineering fundamentals","Electronics","Mechanical engineering fundamentals","Civil engineering fundamentals","Automotive technology","Robotics","Industrial technology","Technical mathematics","Engineering drawing","CAD fundamentals","Technical maintenance","Manufacturing principles","Occupational safety","Applied physics"],
  S07: ["Human anatomy","Human physiology","Biology","Public health education","Nutrition education","Psychology fundamentals","Human development","Healthcare administration","Medical terminology","Health information management","First-aid theory"],
  S08: ["Graphic design","Digital illustration","Photography","Video production","Audio engineering","Music production","Sound design","Animation","Digital publishing","Creative entrepreneurship","Media management","Visual communication"],
  S09: ["Legal fundamentals","South African legal systems","Constitutional education","Business law fundamentals","Labour law fundamentals","Governance","Public administration","Compliance","Ethics","Consumer rights","Civic education","Research and legal literacy"],
  S10: ["Leadership","Workplace readiness","Project management","Professional ethics","Conflict resolution","Critical thinking","Problem solving","Time management","Career development","CV preparation","Interview preparation","Workplace communication","Entrepreneurship","Professional development","Personal financial management"],
};

// Subjects that have a live course in Stage 1
const liveSubjects = ["Basic computer literacy"];

const course = {
  id: "C-S01-CL",
  school: "S01",
  subject: "Basic computer literacy",
  title: "Complete Computer Literacy Programme",
  level: "Foundation",
  description: "From 'what is a computer' to working safely online. Four modules, twelve lessons, a test after each module and a final examination. Written for people starting from zero.",
  objectives: [
    "Name the main parts of a computer and explain what each one does",
    "Use an operating system, and organise files and folders so nothing gets lost",
    "Explain how the internet connects devices, search well, and write a proper email",
    "Protect your accounts, your money and your files from the most common threats",
  ],
  prerequisites: "None. If you can read this, you can start.",
  completion: "Complete all 12 lessons, pass all 4 module tests (60%) and pass the final examination (70%). The written final response is reviewed separately by an educator.",
  passModule: 60, passFinal: 70, finalMinutes: 25,
};

const modules = [
  { id: "M1", title: "Meet the Machine", summary: "What a computer actually does, what is inside it, and what you plug into it.",
    comp: ["C-HW", "Identify core computer hardware and explain its role"],
    lessons: [
      { id: "L1-1", title: "What a computer really does", minutes: 8,
        obj: ["Describe the input, processing, storage and output cycle","Tell hardware and software apart"],
        body: `A computer is a machine that takes in information, works on it by following instructions, keeps what matters, and shows you the result. Everything from a calculator app to a banking website follows the same four steps.

## The four steps
- Input: information goes in. Typing on a keyboard, tapping a screen, speaking to a microphone, scanning a barcode.
- Processing: the computer follows instructions and works on that information.
- Storage: information is kept so it is still there later.
- Output: results come out. Words on a screen, a printed page, sound from a speaker.

Think of a till at a shop. The cashier scans an item (input), the till finds the price and adds it up (processing), the sale is saved (storage), and the slip prints (output).

## Hardware and software
> Hardware is the physical parts you can touch. Software is the instructions that tell the hardware what to do.

A keyboard is hardware. The program you type a letter in is software. A computer with no software is a very expensive paperweight, and software with no hardware has nowhere to run.`,
        activity: "Look at your phone or computer. Write down one example of each step: something you did as input, something that was processed, something stored, and something you saw as output." },
      { id: "L1-2", title: "Inside the box", minutes: 10,
        obj: ["Name the CPU, RAM, storage, motherboard and power supply","Explain why RAM and storage are different"],
        body: `Open a desktop computer and you will see a handful of parts doing very different jobs.

## The five parts to know
- CPU (central processing unit): the brain. It carries out instructions, billions of times per second.
- RAM (memory): the desk you are working on. It holds what the computer is using right now, and is emptied when the power goes off.
- Storage (hard drive or SSD): the filing cabinet. It keeps your files and programs even when the power is off.
- Motherboard: the main circuit board that every other part plugs into, so they can talk to each other.
- Power supply (PSU): turns the wall socket's power into the gentler power the parts need.

## RAM versus storage
> RAM is temporary working space. Storage is permanent keeping space.

A computer with a small RAM and a large drive can still feel slow, because it keeps running out of desk and has to shuffle things back and forth. A bigger desk helps more than a bigger cabinet.

A laptop or phone contains the same ideas, packed much tighter.`,
        activity: "Find your computer's specifications (on Windows: Settings, System, About). Write down the processor name, the amount of RAM, and the size of the drive." },
      { id: "L1-3", title: "Ports, cables and peripherals", minutes: 8,
        obj: ["Classify devices as input, output or storage","Match common ports to their purpose"],
        body: `A peripheral is any device you connect to a computer. They fall into groups by the direction information travels.

## Peripherals
- Input devices send information in: keyboard, mouse, microphone, webcam, scanner.
- Output devices bring information out: monitor, speakers, printer.
- Storage devices keep information: USB flash drive, external hard drive, memory card.
- Some do two jobs. A touchscreen is both input and output.

## Common ports
- USB: the all-rounder. Keyboards, mice, flash drives, phone chargers.
- HDMI: one cable that carries both picture and sound to a monitor or TV.
- Ethernet: a cable connection to a network.
- Headphone jack: analogue audio.

> Before you plug something in, look at the shape of the plug and the port. If it does not slide in easily, it is the wrong port. Never force it.`,
        activity: "Count the ports on your laptop or phone. Name each one and say what you would plug into it." },
    ] },
  { id: "M2", title: "Operating Systems and Files", summary: "The software that runs everything, and how to keep your files in order.",
    comp: ["C-OS", "Navigate an operating system and organise files safely"],
    lessons: [
      { id: "L2-1", title: "What an operating system does", minutes: 8,
        obj: ["Explain the role of an operating system","Name common operating systems"],
        body: `When you switch a computer on, one program starts before all the others and stays in charge. It is the operating system, or OS.

> The operating system manages the hardware, shares it between programs, and gives you a way to use the computer.

## What it manages
- It runs programs and shares the CPU and RAM between them, so your browser and your music player do not fight.
- It manages files, so a document you saved yesterday can be found today.
- It talks to devices through drivers, so your printer and keyboard work.
- It provides the screen you see, with windows, icons and menus.

## Common operating systems
- Windows: most office and school computers.
- macOS: Apple computers.
- Linux: free and open, runs most servers and many desktops.
- Android and iOS: phones and tablets.

Applications such as Word, Excel or a browser are not operating systems. They run on top of one.`,
        activity: "Find out which operating system and which version your device runs. Write it down." },
      { id: "L2-2", title: "The desktop, windows and settings", minutes: 8,
        obj: ["Use windows, the taskbar and settings with confidence","Open, close, minimise and switch between programs"],
        body: `The desktop is the starting screen of your OS. It is where you launch programs and find files.

## Parts of the screen
- Icons: small pictures that open programs or files.
- Taskbar or dock: the strip that shows what is running and lets you switch.
- Start menu or launcher: the list of everything installed.
- Window: the box a program lives in. You can move it, resize it, minimise it to the taskbar, or close it.

## Habits worth building
- Close programs you are not using. Each one uses memory.
- Learn the shortcut to switch windows: Alt and Tab on Windows.
- Use Settings to adjust display size, sound, Wi-Fi and the date and time. If your text is hard to read, enlarge it. That is what the setting is for.

> Closing the window of a program usually ends it. Minimising only hides it. Know which one you did.`,
        activity: "Open three programs, switch between them without using the mouse, then close all three. Then change your screen text size and change it back." },
      { id: "L2-3", title: "Files, folders and paths", minutes: 12,
        obj: ["Explain file names, extensions and folders","Read a file path","Describe safe copy, move, delete and backup habits"],
        body: `A file is a named piece of saved information. A folder is a container for files and other folders. Together they make the filing system.

## Anatomy of a file name
A file called report.docx has two parts. The name is report. The extension is .docx, which tells the OS which program opens it.
- .docx: Word document
- .xlsx: Excel spreadsheet
- .pdf: portable document
- .jpg and .png: pictures
- .mp3: audio

## Reading a path
C:\\Users\\Thandi\\Documents\\report.docx
Read it from left to right. It says: on drive C, in the Users folder, in the folder called Thandi, in Documents, is the file report.docx.

## Handling files safely
- Copy makes a second one. Move relocates the only one.
- Deleting on a computer normally sends a file to the Recycle Bin, where you can restore it. Emptying the bin is final.
- Name things so you can find them in a year: 2026-11_Invoice_Dube.pdf beats Document1.pdf.

> A file that exists in only one place is one accident away from gone. Keep a second copy on a different device.`,
        activity: "Create a folder called Practice. Inside it make three subfolders: Letters, Photos, Money. Save one file into each, then copy the Letters file to a USB drive or another device." },
    ] },
  { id: "M3", title: "The Internet and Email", summary: "How your device reaches the world, how to find reliable information, and how to write email people will answer.",
    comp: ["C-NET", "Use the internet and email effectively and critically"],
    lessons: [
      { id: "L3-1", title: "How the internet reaches you", minutes: 10,
        obj: ["Describe the roles of ISP, router and web server","Explain what a URL and an IP address are"],
        body: `The internet is a huge network of networks. Your phone or laptop joins it through a chain of connections.

## The chain
- Your device connects to a router, by Wi-Fi or by cable. The router directs data between your devices and the outside.
- The router connects to an ISP (internet service provider), the company that sells you access: a fibre, mobile or fixed-wireless provider.
- The ISP connects to the wider internet, where web servers, the computers that hold websites, wait for requests.

## Addresses
- Every connected device has an IP address, a number that identifies it on a network.
- People prefer names, so websites have a domain name such as example.co.za. A system called DNS translates the name into the IP address.
- A URL is the full web address: it says how to connect, which site, and which page.

> Mobile data and Wi-Fi are different ways of reaching the same internet. Wi-Fi is the link from your device to your router. The data plan is what you pay your ISP for.`,
        activity: "Find your router. Write down the name of your Wi-Fi network and your ISP. Then run a search for the website of that ISP and look at its address in the browser bar." },
      { id: "L3-2", title: "Browsers and searching well", minutes: 10,
        obj: ["Use a browser's tabs, bookmarks and history","Judge whether a source is reliable"],
        body: `A browser is the program that fetches web pages and shows them: Chrome, Edge, Firefox, Safari. A search engine is a website you use through a browser to find other websites. They are not the same thing.

## Browser tools
- Tabs let you keep several pages open in one window.
- Bookmarks save pages you will want again.
- History lists where you have been. Private mode stops your own device from keeping that history, but does not hide you from the sites or the network.

## Searching well
- Use specific words. "How to attach a file to an email in Outlook" beats "email help".
- Put exact phrases in quotation marks.
- Look beyond the first result, and notice which results are adverts.

## Is it reliable?
Ask four questions: who wrote it, when, what is it based on, and who benefits if I believe it? A reliable source names its author, shows a date and points to evidence you can check.

> The padlock or https in an address means the connection is encrypted. It does not mean the site is honest. Scam sites can have it too.`,
        activity: "Search for the same question on three different sites. For each, write down the author, the date and whether it names its sources. Decide which one you trust most and why." },
      { id: "L3-3", title: "Email that gets answered", minutes: 10,
        obj: ["Write a clear, professional email","Use To, Cc and Bcc correctly","Send large files sensibly"],
        body: `Email is still the main written channel of work. A good email is short, clear and easy to act on.

## Structure
- Subject: say what it is about. "Invoice 0412 for November" beats "Hi".
- Greeting: use the person's name.
- Body: lead with the point, then the detail. One topic per email.
- Close: say what you need and by when, then your name and contact details.

## To, Cc and Bcc
- To: the people who must act.
- Cc: people who should know. Everyone can see them.
- Bcc: blind copy. Recipients cannot see each other. Use it when sending to a group who do not know each other, to protect their addresses.

## Attachments
Many email services limit attachments to roughly 20 to 25 MB. For a large video, upload it to cloud storage and send the link. Before sending, check that you attached the right file.

> Read it once more before you press Send. An email cannot be called back.`,
        activity: "Write an email to a friend asking them to attend a meeting next week. Give it a proper subject, a greeting, the date and place, and a clear request to confirm. Do not send it unless you want to." },
    ] },
  { id: "M4", title: "Staying Safe Online", summary: "Passwords, scams and backups: the three habits that prevent most of the damage.",
    comp: ["C-SEC", "Apply basic account, scam and backup protection habits"],
    lessons: [
      { id: "L4-1", title: "Passwords and two-factor authentication", minutes: 10,
        obj: ["Create strong, unique passwords","Explain how two-factor authentication helps"],
        body: `Your password is the key to your email, your money and your identity. Most break-ins happen because a password was weak or reused.

## What makes a password strong
- Length matters most. A passphrase of four or five unrelated words is long, easy to remember and hard to guess.
- Unique for every account. If one site is hacked, the thieves try the same email and password everywhere else.
- Never based on your name, birthday or phone number.

## Use a password manager
A password manager stores a different strong password for every account behind one strong password you remember. It is safer than reusing one password or writing them on sticky notes.

## Two-factor authentication
> Two-factor authentication (2FA) asks for a second proof of identity, such as a code from an app or SMS, in addition to your password.

Even if a thief knows your password, they cannot get in without that second proof. Switch it on for email first. Email can reset every other account.

Never share a one-time code with anyone, even someone claiming to be from your bank.`,
        activity: "Turn on 2FA for your main email account. Then change one reused password to a new passphrase." },
      { id: "L4-2", title: "Phishing and scams", minutes: 10,
        obj: ["Recognise phishing messages","Respond safely to a suspicious message"],
        body: `Phishing is a message designed to trick you into handing over information, money or access. It arrives by email, SMS, WhatsApp, phone call or social media.

## Common signs
- Urgency or threat: "Your account will be closed in 2 hours."
- A link or attachment you did not expect.
- A sender address that looks nearly right but is not.
- A request for a PIN, password or one-time code. A real bank never asks for these.
- A prize, refund or job you did not apply for.

## What to do
- Stop. Do not click, do not reply, do not call the number in the message.
- Open your bank's official app or type its address yourself, or phone the number printed on your card.
- Report it, delete it, and warn the person who forwarded it.

> If you already clicked or gave information: change the password straight away, contact your bank, and switch on 2FA. Speed limits the damage.

Scammers rely on fear and hurry. Slowing down is the best defence.`,
        activity: "Look through your SMS or spam folder. Pick three messages and list the warning signs in each." },
      { id: "L4-3", title: "Updates and backups", minutes: 8,
        obj: ["Explain why updates matter","Apply the 3-2-1 backup rule"],
        body: `Two quiet habits protect you from most disasters: installing updates and keeping backups.

## Updates
Software has mistakes, and some of them let attackers in. Updates fix those flaws, and also fix bugs and add features. Turn on automatic updates. The restart that interrupts you is cheaper than losing your data.

## Backups
Drives fail, laptops get stolen, phones fall into water. A backup is a copy of your files kept somewhere else.

> The 3-2-1 rule: keep 3 copies of your data, on 2 different types of storage, with 1 copy kept off-site.

For example: the original on your laptop, a copy on an external drive, and a copy in cloud storage. A copy that sits next to the original is not enough. Power surges, fire and theft take both.

Test your backup now and then by restoring one file. A backup you have never tested is a hope, not a plan.`,
        activity: "List your most important files. For each, say where the three copies are. If you do not have three, make a second copy today." },
    ] },
];

// Question bank: [module, prompt, options, correctIndex, explanation, difficulty]
const mcq = [
  ["M1","Which component carries out instructions and acts as the computer's brain?",["RAM","CPU","Power supply","Hard drive"],1,"The CPU executes instructions. RAM holds working data, the PSU supplies power and the drive stores files.",1],
  ["M1","What is the main difference between RAM and storage?",["RAM is permanent, storage is temporary","RAM is temporary working memory, storage keeps files when power is off","They are the same thing","RAM is only found in phones"],1,"RAM is the working desk that empties without power. Storage is the filing cabinet that keeps files.",1],
  ["M1","A USB flash drive is an example of which type of device?",["Input device","Output device","Storage device","Processing device"],2,"A flash drive keeps information. That makes it a storage device.",1],
  ["M1","Which is an output device?",["Keyboard","Scanner","Microphone","Monitor"],3,"A monitor shows results to the user. The other three send information in.",1],
  ["M1","You type a letter and press Print. Typing the letter belongs to which stage of the cycle?",["Input","Processing","Storage","Output"],0,"Information entering the computer from the user is input.",2],
  ["M1","Which single cable can carry both video and sound to a TV?",["Ethernet","HDMI","Headphone jack","VGA"],1,"HDMI carries digital picture and audio together.",1],
  ["M2","Which of these is an operating system?",["Microsoft Excel","Google Chrome","Windows 11","Outlook"],2,"Windows is an operating system. The others are applications that run on one.",1],
  ["M2","Which file extension normally belongs to a Word document?",[".xlsx",".pdf",".mp3",".docx"],3,"Word documents use .docx. .xlsx is Excel and .pdf is a portable document.",1],
  ["M2","In the path C:\\Users\\Thandi\\Documents\\report.docx, what is the file name?",["Documents","report.docx","C:","Thandi"],1,"The last item in a path is the file. The others are drive and folders.",2],
  ["M2","You delete a file from your hard drive with the Delete key. Where does it normally go?",["It is erased instantly","The Recycle Bin","The cloud","RAM"],1,"On Windows a deleted file normally goes to the Recycle Bin until it is emptied.",1],
  ["M2","Which task is the operating system responsible for?",["Writing your emails","Sharing the CPU and memory between running programs","Selling you internet access","Designing your documents"],1,"Managing hardware resources and running programs is the core job of the OS.",2],
  ["M2","What is the safest protection against losing important files when a drive fails?",["Rename them","Close the folder","Keep a copy on a second device or in the cloud","Delete old files"],2,"Only a separate copy survives a failure of the original drive.",1],
  ["M3","What does an ISP provide?",["Access to the internet","A web browser","An email address only","A computer"],0,"An internet service provider sells you the connection to the internet.",1],
  ["M3","What is the job of a router?",["Store websites","Direct data between your devices and the internet","Translate languages","Print documents"],1,"A router directs traffic between your local devices and the outside network.",1],
  ["M3","A site address begins with https and shows a padlock. What does this tell you?",["The site is definitely honest","The connection between you and the site is encrypted","The site is government-owned","The site is free of adverts"],1,"https encrypts the connection. It says nothing about whether the site owner is trustworthy.",2],
  ["M3","Which is the best sign that a web source is reliable?",["It appears first in search results","It uses bright colours","It names its author and date and cites checkable sources","It has many adverts"],2,"Reliable sources can be traced and checked.",2],
  ["M3","What does Bcc do in an email?",["Sends a copy that other recipients cannot see","Marks the email urgent","Encrypts the email","Adds an attachment"],0,"Bcc recipients are hidden from the others, which protects their addresses.",1],
  ["M3","Many email services limit attachments to roughly 20 to 25 MB. What is the best way to send a 150 MB video?",["Rename the file","Send it in ten emails in a row","Upload it to cloud storage and email the link","Print it"],2,"Share a link to a cloud copy rather than attaching a file that is too large.",2],
  ["M4","Which is the strongest password approach?",["Your birthday","password123","A long, unique passphrase for each account","The same strong password everywhere"],2,"Length and uniqueness matter most. Reusing a password lets one breach open every account.",1],
  ["M4","What does two-factor authentication add?",["A faster login","A second proof of identity beyond the password","A second password you write down","Free antivirus"],1,"2FA requires something extra, such as a code, so a stolen password alone is not enough.",1],
  ["M4","An SMS says your bank account is blocked and gives a link to unblock it. What should you do?",["Click quickly before it closes","Reply with your PIN","Do not click. Check using the bank's official app or the number on your card","Forward it to all your contacts"],2,"Urgent links in unexpected messages are classic phishing. Contact the bank through a channel you trust.",1],
  ["M4","What is phishing?",["A type of computer hardware","Fraudulent messages that trick you into giving information or access","A backup method","A way to speed up your computer"],1,"Phishing is deception delivered by message to steal information, money or access.",1],
  ["M4","Why should you install software updates?",["They remove all your files","They fix security flaws and bugs","They make the screen brighter","They are only for new computers"],1,"Updates patch weaknesses that attackers use.",1],
  ["M4","The 3-2-1 backup rule means:",["3 passwords, 2 devices, 1 email","3 copies, on 2 different types of storage, with 1 copy off-site","3 files, 2 folders, 1 drive","Back up 3 times a day"],1,"Three copies, two kinds of media, one stored elsewhere.",2],
];

const written = {
  id: "Q-W1",
  prompt: "In your own words, explain the difference between RAM and storage. Then explain why a computer with a large drive but very little RAM can still feel slow.",
  rubric: "Full marks (4): correctly says RAM is temporary working memory used by running programs and cleared without power; storage is permanent and holds files; explains that little RAM forces constant swapping or limits how many things can run, so a big drive does not fix it. 3: correct on both parts but weak on the slow-computer explanation. 2: only one part correct. 1: mentions the terms but with errors. 0: wrong or empty.",
  marks: 4,
};

module.exports = { schools, subjectsBySchool, liveSubjects, course, modules, mcq, written };
