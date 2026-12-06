![](/assets/img/images/Pasted%20image%2020241119183131.png)
###     …  بِسْمِ اللَّـهِ الرَّحْمَـٰنِ الرَّحِيمِ  …


## what is PE :

ال PE هو اختصار لPortable Executable يعتبر file format ل executables زي مثلا (.exe , .dll , .sys) او غيره في windows و برضه يعتبر data structure فيه معلومات بتقول للwindows loader معلومات عن الexecutable و ايه الحاجات الي بيحتاجها عشان يقدر يشتغل زي مثلا  ( dynamic library references for linking, API export, import tables, resource management data, and TLS data.)

اي PE structure بيتكون من 7 أجزاء رئيسية هم (**DOS Header, DOS Stub, PE File Header, Image Optional Header, Section Table, Data Directories, and Sections.**) كل جزء فيهم له وظيفة معينة و بيحتوي على معلومات لها علاقة بالفايل ده .

---

عشان نقدر نفهم الموضوع كويس تعالى نفتح اي executable بأستخدام اداه اسمها PE-bear عشان نقدر نشوف تفاصيل ال7 headers الي بنقول عليهم فوق , على سبيل المثال هنفتح calc.exe باستخدام البرنامج و نشوف ايه الي هيطلعلنا و نحلله . 
![](/assets/img/images/Pasted%20image%2020241122161510.png)

---

### DOS Header (64-byte-long structure) : 
1. ![](/assets/img/images/Pasted%20image%2020241122162345.png)
 ![](/assets/img/images/Pasted%20image%2020241122162748.png)
 اول حاجة هنلاقي في الstream هو عبارة عن signature بنسمي الحاجة ديه في اي فايل `magic byte` بتقولنا الفايل ده عبارة عن ايه اصلا صورة ولا executable ولا ايه بظبط , زي ما واضح هنا هنلاقي `4D 5A` ده signature بيقولنا ان الفايل ده`MS Dos` يعني executable بيشتغل على windows 

2. تاني حاجة هنلافيها في اخر ال stream حاجة اسمها `e_lfanew` هي عبارة عن offset بتقولنا فين بداية حاجة اسمها `NT headers` هي عبارة عن Data structure مليان معلومات عن الfile

---
### DOS stub :![](/assets/img/images/Pasted%20image%2020241122181827.png)
تاني حاجة هنلاقيها معانا هي **DOS Stub**، وهو برنامج 16-bit صغير موجود لأغراض التوافق مع أنظمة MS-DOS القديمة فقط. في التشغيل العادي على Windows، الـ Windows PE Loader لا يشغّل الـ DOS Stub أصلاً — بل يقرأ قيمة `e_lfanew` من الـ DOS Header ويقفز مباشرة إلى الـ `NT Headers` لتحميل البرنامج. أما إذا حاول شخص تشغيل الملف داخل بيئة MS-DOS القديمة، فعندها فقط يتنفذ الـ DOS Stub ويطبع الرسالة:
`"This program cannot be run in DOS mode."`
وبعدها ينهي التنفيذ مباشرة.
summary : (credit to :https://0xrick.github.io/images/wininternals/pe3/12.png )

![](/assets/img/images/12.png)

---
### NT Headers : 
#### Signature : ![](/assets/img/images/Pasted%20image%2020241123205354.png)
1. اول حاجة هي الsignature و بأختصار بتقول انه Portable Executable
#### File Header : 
تاني header هنلاقيه معانا هو الFile Header , بيتكون من 4 حاجات (signature ,machine ,number of sections , size of optional header , characteristics) 
 ![](/assets/img/images/Pasted%20image%2020241123205151.png)
1. اول حاجة و هي الmachine بتقولك المعمارية الي هو شغال بيها ![](/assets/img/images/Pasted%20image%2020241119195909.png)
2. ثاني حاجة و هي الnumber of sections بتقولك عدد الsections زي مثلا ال `.text` الي شايل الكود بتاع البرنامج او `.data` الي بيكون فيه الvariables الي برا الfunction او جوا الfunction بس local مثلا في حالة الكتابة بالc يعني الvar من بيطير لما الfunction تتقفل (حاجة اسمها lifetime) 
3. ثالث حاجة بتقولك الsize بتاع ال optional header
4. رابع حاجة هي الCharacteristics هي عبارة عن flags بتزود ببعض المعلومات ![](/assets/img/images/Pasted%20image%2020241119201006.png)

---
### Optional header : 
هي عبارة عن structure ليها اصدارين واحد 32-bit و واحد bit-64 تقريبا الاتنين فيهم نفس الmembers ![](/assets/img/images/Pasted%20image%2020241124000102.png)
الoptional header فيها معلومات عن كل ما يخص البرنامح من ناحية الmemory و بتزود الloader بمعلومات عن ازاي يشغل البرنامج و فين الentry point بتاعته (غالبا بيكون الaddress بتاع الmain function) , يلا نتكلم عن شوية headers منهم 

- `Magic` : بتقول البرنامج ده 64 ولا 32 bit
- `Size of code` : بتقولك حجم الكود في ال`.text` section
- `Entry point` : بتقولك الoffset بتاع الentry point
- `Base of code` : بتقولك الoffset بتاع بداية `.text` section
- `Image base` : هو الbase address لل executable في الvirtual memory 
---
### Data Directory : 
![](/assets/img/images/Pasted%20image%2020241124010137.png)
ال data directory هو عبارة عن table فيه فيه معلومات مهمة للloader زي مثلا الfunctions الي اتعملها import من libraries (المعلومة ديه بتكون في الimport directory)  او مثلا ال resource table الي بيحتوي على اماكن زي الicons او الصور او غيره .

كل entry في الtable ليها structure بتتكون من :
- virtual address (4 bytes) : الaddress بتاع بداية الdirectory ده في ال virtual memory 
- size : مساحة ال directory في الmemory 

---
### Sections : 
و بعد كدة بيجي جزء الsections الي فيه كله الsections الي قولنا بعضها فوق زي مثلا ال.text الي بيكون فيها الكود ، و ديه جدول فيه الsections و نبذة عن دور كل واحد فيهم :
.text: Contains the executable code of the program.
.data: Contains the initialized data.
.bss: Contains uninitialized data.
.rdata: Contains read-only initialized data.
.edata: Contains the export tables.
.idata: Contains the import tables.
.reloc: Contains image relocation information.
.rsrc: Contains resources used by the program, these include images, icons or even embedded binaries.
.tls: (Thread Local Storage), provides storage for every executing thread of the program.

---
### what is the benefit of knowing pe headers : 
معرفة الpe headers مهمة جدا بالنسبة لناس كتير زي الmalware analyst , malware developer or developer كمثال مثلا لو الmalware analyst حلل ال pe headers بتاعت malware ممكن يعرف عنه حاجات كتير جدا زي مثلا ال import table الي فيه ايه الfunctions الي استخدمها الmalware او مثلا ال time staps الي بتقول الbinary ده اتعمله compile امتى
