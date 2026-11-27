-- PixelProTech Institution seed (generated). Run after schema.sql.

INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S01',1,'Digital Intelligence & Computer Science','How machines work, and how to make them work for you.','live');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S02',2,'Business & Commerce','Run, fund and grow something that lasts.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S03',3,'Administration & Office Operations','The craft that keeps every organisation moving.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S04',4,'Mathematics & Sciences','Numbers, nature and the habit of proof.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S05',5,'Languages & Communication','Say it clearly, in the language people trust.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S06',6,'Engineering & Technical Sciences','Build, measure, repair, make safe.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S07',7,'Health & Human Sciences','Understand the body and the people inside it.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S08',8,'Creative Industries & Digital Media','Sound, image, motion, story.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S09',9,'Law, Governance & Civic Education','Know the rules that shape your life.','structured');
INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES('S10',10,'Professional & Career Development','Be ready before the opportunity arrives.','structured');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-01','S01','Basic computer literacy','live');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-02','S01','Computer hardware','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-03','S01','Operating systems','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-04','S01','Windows and Linux fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-05','S01','File and folder management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-06','S01','Microsoft Word','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-07','S01','Microsoft Excel','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-08','S01','Microsoft PowerPoint','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-09','S01','Microsoft Outlook','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-10','S01','Email and internet usage','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-11','S01','Digital communication','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-12','S01','Data capture','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-13','S01','Database fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-14','S01','Computer networking','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-15','S01','Cybersecurity','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-16','S01','Cloud computing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-17','S01','Artificial intelligence literacy','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-18','S01','Programming fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-19','S01','Web development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-20','S01','Software development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-21','S01','IT support','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-22','S01','Computer troubleshooting','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-23','S01','Information systems','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S01-24','S01','Data analytics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-01','S02','Business studies','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-02','S02','Business management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-03','S02','Entrepreneurship','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-04','S02','Economics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-05','S02','Financial literacy','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-06','S02','Accounting','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-07','S02','Bookkeeping','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-08','S02','Business mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-09','S02','Marketing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-10','S02','Sales management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-11','S02','Business communication','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-12','S02','Operations management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-13','S02','Supply chain fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-14','S02','Procurement','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-15','S02','Business planning','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-16','S02','Financial management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S02-17','S02','Small business development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-01','S03','Office administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-02','S03','Administrative procedures','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-03','S03','Data capture','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-04','S03','Records management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-05','S03','Filing systems','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-06','S03','Document management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-07','S03','Reception operations','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-08','S03','Customer service','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-09','S03','Business correspondence','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-10','S03','Report writing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-11','S03','Meeting administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-12','S03','Scheduling','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-13','S03','Human resource administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-14','S03','Payroll fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-15','S03','Inventory administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-16','S03','Office productivity','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S03-17','S03','Professional workplace conduct','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-01','S04','Primary mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-02','S04','Intermediate mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-03','S04','Advanced mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-04','S04','Algebra','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-05','S04','Geometry','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-06','S04','Trigonometry','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-07','S04','Calculus','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-08','S04','Statistics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-09','S04','Probability','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-10','S04','Physics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-11','S04','Chemistry','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-12','S04','Biology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-13','S04','Environmental science','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-14','S04','Scientific reasoning','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-15','S04','Laboratory theory','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S04-16','S04','Applied mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-01','S05','English','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-02','S05','Afrikaans','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-03','S05','isiZulu','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-04','S05','isiXhosa','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-05','S05','Sesotho','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-06','S05','Setswana','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-07','S05','Other African languages','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-08','S05','International languages','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-09','S05','Grammar','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-10','S05','Reading comprehension','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-11','S05','Academic writing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-12','S05','Business writing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-13','S05','Public speaking','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-14','S05','Presentation skills','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-15','S05','Professional communication','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S05-16','S05','Translation fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-01','S06','Electrical engineering fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-02','S06','Electronics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-03','S06','Mechanical engineering fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-04','S06','Civil engineering fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-05','S06','Automotive technology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-06','S06','Robotics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-07','S06','Industrial technology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-08','S06','Technical mathematics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-09','S06','Engineering drawing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-10','S06','CAD fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-11','S06','Technical maintenance','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-12','S06','Manufacturing principles','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-13','S06','Occupational safety','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S06-14','S06','Applied physics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-01','S07','Human anatomy','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-02','S07','Human physiology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-03','S07','Biology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-04','S07','Public health education','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-05','S07','Nutrition education','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-06','S07','Psychology fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-07','S07','Human development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-08','S07','Healthcare administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-09','S07','Medical terminology','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-10','S07','Health information management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S07-11','S07','First-aid theory','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-01','S08','Graphic design','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-02','S08','Digital illustration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-03','S08','Photography','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-04','S08','Video production','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-05','S08','Audio engineering','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-06','S08','Music production','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-07','S08','Sound design','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-08','S08','Animation','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-09','S08','Digital publishing','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-10','S08','Creative entrepreneurship','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-11','S08','Media management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S08-12','S08','Visual communication','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-01','S09','Legal fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-02','S09','South African legal systems','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-03','S09','Constitutional education','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-04','S09','Business law fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-05','S09','Labour law fundamentals','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-06','S09','Governance','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-07','S09','Public administration','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-08','S09','Compliance','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-09','S09','Ethics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-10','S09','Consumer rights','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-11','S09','Civic education','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S09-12','S09','Research and legal literacy','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-01','S10','Leadership','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-02','S10','Workplace readiness','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-03','S10','Project management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-04','S10','Professional ethics','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-05','S10','Conflict resolution','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-06','S10','Critical thinking','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-07','S10','Problem solving','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-08','S10','Time management','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-09','S10','Career development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-10','S10','CV preparation','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-11','S10','Interview preparation','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-12','S10','Workplace communication','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-13','S10','Entrepreneurship','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-14','S10','Professional development','registered');
INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES('S10-15','S10','Personal financial management','registered');
INSERT OR REPLACE INTO courses(id,school_id,subject_id,title,description,level,objectives,prerequisites,completion,pass_module,pass_final,final_minutes,published) VALUES('C-S01-CL','S01','S01-01','Complete Computer Literacy Programme','From ''what is a computer'' to working safely online. Four modules, twelve lessons, a test after each module and a final examination. Written for people starting from zero.','Foundation','["Name the main parts of a computer and explain what each one does","Use an operating system, and organise files and folders so nothing gets lost","Explain how the internet connects devices, search well, and write a proper email","Protect your accounts, your money and your files from the most common threats"]','None. If you can read this, you can start.','Complete all 12 lessons, pass all 4 module tests (60%) and pass the final examination (70%). The written final response is reviewed separately by an educator.',60,70,25,1);
INSERT OR REPLACE INTO modules(id,course_id,position,title,summary,comp_key,comp_title) VALUES('C-S01-CL-M1','C-S01-CL',1,'Meet the Machine','What a computer actually does, what is inside it, and what you plug into it.','C-HW','Identify core computer hardware and explain its role');
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L1-1','C-S01-CL-M1',1,'What a computer really does','["Describe the input, processing, storage and output cycle","Tell hardware and software apart"]','A computer is a machine that takes in information, works on it by following instructions, keeps what matters, and shows you the result. Everything from a calculator app to a banking website follows the same four steps.

## The four steps
- Input: information goes in. Typing on a keyboard, tapping a screen, speaking to a microphone, scanning a barcode.
- Processing: the computer follows instructions and works on that information.
- Storage: information is kept so it is still there later.
- Output: results come out. Words on a screen, a printed page, sound from a speaker.

Think of a till at a shop. The cashier scans an item (input), the till finds the price and adds it up (processing), the sale is saved (storage), and the slip prints (output).

## Hardware and software
> Hardware is the physical parts you can touch. Software is the instructions that tell the hardware what to do.

A keyboard is hardware. The program you type a letter in is software. A computer with no software is a very expensive paperweight, and software with no hardware has nowhere to run.','Look at your phone or computer. Write down one example of each step: something you did as input, something that was processed, something stored, and something you saw as output.',8,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L1-2','C-S01-CL-M1',2,'Inside the box','["Name the CPU, RAM, storage, motherboard and power supply","Explain why RAM and storage are different"]','Open a desktop computer and you will see a handful of parts doing very different jobs.

## The five parts to know
- CPU (central processing unit): the brain. It carries out instructions, billions of times per second.
- RAM (memory): the desk you are working on. It holds what the computer is using right now, and is emptied when the power goes off.
- Storage (hard drive or SSD): the filing cabinet. It keeps your files and programs even when the power is off.
- Motherboard: the main circuit board that every other part plugs into, so they can talk to each other.
- Power supply (PSU): turns the wall socket''s power into the gentler power the parts need.

## RAM versus storage
> RAM is temporary working space. Storage is permanent keeping space.

A computer with a small RAM and a large drive can still feel slow, because it keeps running out of desk and has to shuffle things back and forth. A bigger desk helps more than a bigger cabinet.

A laptop or phone contains the same ideas, packed much tighter.','Find your computer''s specifications (on Windows: Settings, System, About). Write down the processor name, the amount of RAM, and the size of the drive.',10,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L1-3','C-S01-CL-M1',3,'Ports, cables and peripherals','["Classify devices as input, output or storage","Match common ports to their purpose"]','A peripheral is any device you connect to a computer. They fall into groups by the direction information travels.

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

> Before you plug something in, look at the shape of the plug and the port. If it does not slide in easily, it is the wrong port. Never force it.','Count the ports on your laptop or phone. Name each one and say what you would plug into it.',8,1);
INSERT OR REPLACE INTO modules(id,course_id,position,title,summary,comp_key,comp_title) VALUES('C-S01-CL-M2','C-S01-CL',2,'Operating Systems and Files','The software that runs everything, and how to keep your files in order.','C-OS','Navigate an operating system and organise files safely');
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L2-1','C-S01-CL-M2',1,'What an operating system does','["Explain the role of an operating system","Name common operating systems"]','When you switch a computer on, one program starts before all the others and stays in charge. It is the operating system, or OS.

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

Applications such as Word, Excel or a browser are not operating systems. They run on top of one.','Find out which operating system and which version your device runs. Write it down.',8,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L2-2','C-S01-CL-M2',2,'The desktop, windows and settings','["Use windows, the taskbar and settings with confidence","Open, close, minimise and switch between programs"]','The desktop is the starting screen of your OS. It is where you launch programs and find files.

## Parts of the screen
- Icons: small pictures that open programs or files.
- Taskbar or dock: the strip that shows what is running and lets you switch.
- Start menu or launcher: the list of everything installed.
- Window: the box a program lives in. You can move it, resize it, minimise it to the taskbar, or close it.

## Habits worth building
- Close programs you are not using. Each one uses memory.
- Learn the shortcut to switch windows: Alt and Tab on Windows.
- Use Settings to adjust display size, sound, Wi-Fi and the date and time. If your text is hard to read, enlarge it. That is what the setting is for.

> Closing the window of a program usually ends it. Minimising only hides it. Know which one you did.','Open three programs, switch between them without using the mouse, then close all three. Then change your screen text size and change it back.',8,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L2-3','C-S01-CL-M2',3,'Files, folders and paths','["Explain file names, extensions and folders","Read a file path","Describe safe copy, move, delete and backup habits"]','A file is a named piece of saved information. A folder is a container for files and other folders. Together they make the filing system.

## Anatomy of a file name
A file called report.docx has two parts. The name is report. The extension is .docx, which tells the OS which program opens it.
- .docx: Word document
- .xlsx: Excel spreadsheet
- .pdf: portable document
- .jpg and .png: pictures
- .mp3: audio

## Reading a path
C:\Users\Thandi\Documents\report.docx
Read it from left to right. It says: on drive C, in the Users folder, in the folder called Thandi, in Documents, is the file report.docx.

## Handling files safely
- Copy makes a second one. Move relocates the only one.
- Deleting on a computer normally sends a file to the Recycle Bin, where you can restore it. Emptying the bin is final.
- Name things so you can find them in a year: 2026-11_Invoice_Dube.pdf beats Document1.pdf.

> A file that exists in only one place is one accident away from gone. Keep a second copy on a different device.','Create a folder called Practice. Inside it make three subfolders: Letters, Photos, Money. Save one file into each, then copy the Letters file to a USB drive or another device.',12,1);
INSERT OR REPLACE INTO modules(id,course_id,position,title,summary,comp_key,comp_title) VALUES('C-S01-CL-M3','C-S01-CL',3,'The Internet and Email','How your device reaches the world, how to find reliable information, and how to write email people will answer.','C-NET','Use the internet and email effectively and critically');
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L3-1','C-S01-CL-M3',1,'How the internet reaches you','["Describe the roles of ISP, router and web server","Explain what a URL and an IP address are"]','The internet is a huge network of networks. Your phone or laptop joins it through a chain of connections.

## The chain
- Your device connects to a router, by Wi-Fi or by cable. The router directs data between your devices and the outside.
- The router connects to an ISP (internet service provider), the company that sells you access: a fibre, mobile or fixed-wireless provider.
- The ISP connects to the wider internet, where web servers, the computers that hold websites, wait for requests.

## Addresses
- Every connected device has an IP address, a number that identifies it on a network.
- People prefer names, so websites have a domain name such as example.co.za. A system called DNS translates the name into the IP address.
- A URL is the full web address: it says how to connect, which site, and which page.

> Mobile data and Wi-Fi are different ways of reaching the same internet. Wi-Fi is the link from your device to your router. The data plan is what you pay your ISP for.','Find your router. Write down the name of your Wi-Fi network and your ISP. Then run a search for the website of that ISP and look at its address in the browser bar.',10,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L3-2','C-S01-CL-M3',2,'Browsers and searching well','["Use a browser''s tabs, bookmarks and history","Judge whether a source is reliable"]','A browser is the program that fetches web pages and shows them: Chrome, Edge, Firefox, Safari. A search engine is a website you use through a browser to find other websites. They are not the same thing.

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

> The padlock or https in an address means the connection is encrypted. It does not mean the site is honest. Scam sites can have it too.','Search for the same question on three different sites. For each, write down the author, the date and whether it names its sources. Decide which one you trust most and why.',10,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L3-3','C-S01-CL-M3',3,'Email that gets answered','["Write a clear, professional email","Use To, Cc and Bcc correctly","Send large files sensibly"]','Email is still the main written channel of work. A good email is short, clear and easy to act on.

## Structure
- Subject: say what it is about. "Invoice 0412 for November" beats "Hi".
- Greeting: use the person''s name.
- Body: lead with the point, then the detail. One topic per email.
- Close: say what you need and by when, then your name and contact details.

## To, Cc and Bcc
- To: the people who must act.
- Cc: people who should know. Everyone can see them.
- Bcc: blind copy. Recipients cannot see each other. Use it when sending to a group who do not know each other, to protect their addresses.

## Attachments
Many email services limit attachments to roughly 20 to 25 MB. For a large video, upload it to cloud storage and send the link. Before sending, check that you attached the right file.

> Read it once more before you press Send. An email cannot be called back.','Write an email to a friend asking them to attend a meeting next week. Give it a proper subject, a greeting, the date and place, and a clear request to confirm. Do not send it unless you want to.',10,1);
INSERT OR REPLACE INTO modules(id,course_id,position,title,summary,comp_key,comp_title) VALUES('C-S01-CL-M4','C-S01-CL',4,'Staying Safe Online','Passwords, scams and backups: the three habits that prevent most of the damage.','C-SEC','Apply basic account, scam and backup protection habits');
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L4-1','C-S01-CL-M4',1,'Passwords and two-factor authentication','["Create strong, unique passwords","Explain how two-factor authentication helps"]','Your password is the key to your email, your money and your identity. Most break-ins happen because a password was weak or reused.

## What makes a password strong
- Length matters most. A passphrase of four or five unrelated words is long, easy to remember and hard to guess.
- Unique for every account. If one site is hacked, the thieves try the same email and password everywhere else.
- Never based on your name, birthday or phone number.

## Use a password manager
A password manager stores a different strong password for every account behind one strong password you remember. It is safer than reusing one password or writing them on sticky notes.

## Two-factor authentication
> Two-factor authentication (2FA) asks for a second proof of identity, such as a code from an app or SMS, in addition to your password.

Even if a thief knows your password, they cannot get in without that second proof. Switch it on for email first. Email can reset every other account.

Never share a one-time code with anyone, even someone claiming to be from your bank.','Turn on 2FA for your main email account. Then change one reused password to a new passphrase.',10,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L4-2','C-S01-CL-M4',2,'Phishing and scams','["Recognise phishing messages","Respond safely to a suspicious message"]','Phishing is a message designed to trick you into handing over information, money or access. It arrives by email, SMS, WhatsApp, phone call or social media.

## Common signs
- Urgency or threat: "Your account will be closed in 2 hours."
- A link or attachment you did not expect.
- A sender address that looks nearly right but is not.
- A request for a PIN, password or one-time code. A real bank never asks for these.
- A prize, refund or job you did not apply for.

## What to do
- Stop. Do not click, do not reply, do not call the number in the message.
- Open your bank''s official app or type its address yourself, or phone the number printed on your card.
- Report it, delete it, and warn the person who forwarded it.

> If you already clicked or gave information: change the password straight away, contact your bank, and switch on 2FA. Speed limits the damage.

Scammers rely on fear and hurry. Slowing down is the best defence.','Look through your SMS or spam folder. Pick three messages and list the warning signs in each.',10,1);
INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES('C-S01-CL-L4-3','C-S01-CL-M4',3,'Updates and backups','["Explain why updates matter","Apply the 3-2-1 backup rule"]','Two quiet habits protect you from most disasters: installing updates and keeping backups.

## Updates
Software has mistakes, and some of them let attackers in. Updates fix those flaws, and also fix bugs and add features. Turn on automatic updates. The restart that interrupts you is cheaper than losing your data.

## Backups
Drives fail, laptops get stolen, phones fall into water. A backup is a copy of your files kept somewhere else.

> The 3-2-1 rule: keep 3 copies of your data, on 2 different types of storage, with 1 copy kept off-site.

For example: the original on your laptop, a copy on an external drive, and a copy in cloud storage. A copy that sits next to the original is not enough. Power surges, fire and theft take both.

Test your backup now and then by restoring one file. A backup you have never tested is a hope, not a plan.','List your most important files. For each, say where the three copies are. If you do not have three, make a second copy today.',8,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q001','C-S01-CL','C-S01-CL-M1','mcq','Which component carries out instructions and acts as the computer''s brain?','["RAM","CPU","Power supply","Hard drive"]',1,'The CPU executes instructions. RAM holds working data, the PSU supplies power and the drive stores files.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q002','C-S01-CL','C-S01-CL-M1','mcq','What is the main difference between RAM and storage?','["RAM is permanent, storage is temporary","RAM is temporary working memory, storage keeps files when power is off","They are the same thing","RAM is only found in phones"]',1,'RAM is the working desk that empties without power. Storage is the filing cabinet that keeps files.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q003','C-S01-CL','C-S01-CL-M1','mcq','A USB flash drive is an example of which type of device?','["Input device","Output device","Storage device","Processing device"]',2,'A flash drive keeps information. That makes it a storage device.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q004','C-S01-CL','C-S01-CL-M1','mcq','Which is an output device?','["Keyboard","Scanner","Microphone","Monitor"]',3,'A monitor shows results to the user. The other three send information in.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q005','C-S01-CL','C-S01-CL-M1','mcq','You type a letter and press Print. Typing the letter belongs to which stage of the cycle?','["Input","Processing","Storage","Output"]',0,'Information entering the computer from the user is input.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q006','C-S01-CL','C-S01-CL-M1','mcq','Which single cable can carry both video and sound to a TV?','["Ethernet","HDMI","Headphone jack","VGA"]',1,'HDMI carries digital picture and audio together.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q007','C-S01-CL','C-S01-CL-M2','mcq','Which of these is an operating system?','["Microsoft Excel","Google Chrome","Windows 11","Outlook"]',2,'Windows is an operating system. The others are applications that run on one.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q008','C-S01-CL','C-S01-CL-M2','mcq','Which file extension normally belongs to a Word document?','[".xlsx",".pdf",".mp3",".docx"]',3,'Word documents use .docx. .xlsx is Excel and .pdf is a portable document.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q009','C-S01-CL','C-S01-CL-M2','mcq','In the path C:\Users\Thandi\Documents\report.docx, what is the file name?','["Documents","report.docx","C:","Thandi"]',1,'The last item in a path is the file. The others are drive and folders.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q010','C-S01-CL','C-S01-CL-M2','mcq','You delete a file from your hard drive with the Delete key. Where does it normally go?','["It is erased instantly","The Recycle Bin","The cloud","RAM"]',1,'On Windows a deleted file normally goes to the Recycle Bin until it is emptied.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q011','C-S01-CL','C-S01-CL-M2','mcq','Which task is the operating system responsible for?','["Writing your emails","Sharing the CPU and memory between running programs","Selling you internet access","Designing your documents"]',1,'Managing hardware resources and running programs is the core job of the OS.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q012','C-S01-CL','C-S01-CL-M2','mcq','What is the safest protection against losing important files when a drive fails?','["Rename them","Close the folder","Keep a copy on a second device or in the cloud","Delete old files"]',2,'Only a separate copy survives a failure of the original drive.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q013','C-S01-CL','C-S01-CL-M3','mcq','What does an ISP provide?','["Access to the internet","A web browser","An email address only","A computer"]',0,'An internet service provider sells you the connection to the internet.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q014','C-S01-CL','C-S01-CL-M3','mcq','What is the job of a router?','["Store websites","Direct data between your devices and the internet","Translate languages","Print documents"]',1,'A router directs traffic between your local devices and the outside network.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q015','C-S01-CL','C-S01-CL-M3','mcq','A site address begins with https and shows a padlock. What does this tell you?','["The site is definitely honest","The connection between you and the site is encrypted","The site is government-owned","The site is free of adverts"]',1,'https encrypts the connection. It says nothing about whether the site owner is trustworthy.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q016','C-S01-CL','C-S01-CL-M3','mcq','Which is the best sign that a web source is reliable?','["It appears first in search results","It uses bright colours","It names its author and date and cites checkable sources","It has many adverts"]',2,'Reliable sources can be traced and checked.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q017','C-S01-CL','C-S01-CL-M3','mcq','What does Bcc do in an email?','["Sends a copy that other recipients cannot see","Marks the email urgent","Encrypts the email","Adds an attachment"]',0,'Bcc recipients are hidden from the others, which protects their addresses.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q018','C-S01-CL','C-S01-CL-M3','mcq','Many email services limit attachments to roughly 20 to 25 MB. What is the best way to send a 150 MB video?','["Rename the file","Send it in ten emails in a row","Upload it to cloud storage and email the link","Print it"]',2,'Share a link to a cloud copy rather than attaching a file that is too large.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q019','C-S01-CL','C-S01-CL-M4','mcq','Which is the strongest password approach?','["Your birthday","password123","A long, unique passphrase for each account","The same strong password everywhere"]',2,'Length and uniqueness matter most. Reusing a password lets one breach open every account.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q020','C-S01-CL','C-S01-CL-M4','mcq','What does two-factor authentication add?','["A faster login","A second proof of identity beyond the password","A second password you write down","Free antivirus"]',1,'2FA requires something extra, such as a code, so a stolen password alone is not enough.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q021','C-S01-CL','C-S01-CL-M4','mcq','An SMS says your bank account is blocked and gives a link to unblock it. What should you do?','["Click quickly before it closes","Reply with your PIN","Do not click. Check using the bank''s official app or the number on your card","Forward it to all your contacts"]',2,'Urgent links in unexpected messages are classic phishing. Contact the bank through a channel you trust.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q022','C-S01-CL','C-S01-CL-M4','mcq','What is phishing?','["A type of computer hardware","Fraudulent messages that trick you into giving information or access","A backup method","A way to speed up your computer"]',1,'Phishing is deception delivered by message to steal information, money or access.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q023','C-S01-CL','C-S01-CL-M4','mcq','Why should you install software updates?','["They remove all your files","They fix security flaws and bugs","They make the screen brighter","They are only for new computers"]',1,'Updates patch weaknesses that attackers use.',1,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q024','C-S01-CL','C-S01-CL-M4','mcq','The 3-2-1 backup rule means:','["3 passwords, 2 devices, 1 email","3 copies, on 2 different types of storage, with 1 copy off-site","3 files, 2 folders, 1 drive","Back up 3 times a day"]',1,'Three copies, two kinds of media, one stored elsewhere.',2,NULL,1);
INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES('Q-W1','C-S01-CL',NULL,'written','In your own words, explain the difference between RAM and storage. Then explain why a computer with a large drive but very little RAM can still feel slow.',NULL,NULL,NULL,2,'Full marks (4): correctly says RAM is temporary working memory used by running programs and cleared without power; storage is permanent and holds files; explains that little RAM forces constant swapping or limits how many things can run, so a big drive does not fix it. 3: correct on both parts but weak on the slow-computer explanation. 2: only one part correct. 1: mentions the terms but with errors. 0: wrong or empty.',4);
