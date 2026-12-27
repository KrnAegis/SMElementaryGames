/* Christmas trivia: 15 Easy, 15 Medium, 10 Hard. References, not a quoted Bible edition. */
(function(root){
const rows={
easy:[
['Who was the mother of Jesus?','Mary',[],'Luke 1:30–31; 2:6–7','Mary was chosen to be Jesus’ mother and cared for him when he was born.'],
['Who was Mary going to marry when an angel told her about Jesus?','Joseph',[],'Luke 1:26–27','Mary was pledged to marry Joseph, who later took her as his wife.'],
['In what town was Jesus born?','Bethlehem',[],'Luke 2:4–7','Mary and Joseph traveled to Bethlehem, where Jesus was born.'],
['What did Mary lay baby Jesus in after he was born?','A manger',['A feeding trough'],'Luke 2:7','Mary laid Jesus in a manger, a place used to hold food for animals.'],
['What animals were the shepherds looking after on the night Jesus was born?','Sheep',['Their flock'],'Luke 2:8','The shepherds were outside at night, watching over their flocks.'],
['Who appeared to the shepherds with good news about Jesus’ birth?','An angel',['An angel of the Lord'],'Luke 2:9–11','An angel told the shepherds the joyful news that a Savior had been born.'],
['What did the wise men see that led them toward Jesus?','A star',['His star'],'Matthew 2:1–2, 9–10','The wise men saw a star and came to worship Jesus.'],
['What name were Mary and Joseph told to give the baby?','Jesus',[],'Luke 1:31; Matthew 1:21','God’s messengers told both Mary and Joseph that the child should be named Jesus.'],
['What did Mary wrap baby Jesus in?','Cloths',['Swaddling cloths','Bands of cloth','Swaddling clothes'],'Luke 2:7','Mary wrapped her newborn baby snugly in cloths and laid him in a manger.'],
['After hearing the angels, did the shepherds go to see Jesus or stay where they were?','They went to see Jesus',['They went to Bethlehem'],'Luke 2:15–16','The shepherds hurried to find Mary, Joseph, and the baby.'],
['When the shepherds were frightened, what did the angel tell them?','Do not be afraid',['Fear not','Don’t be scared'],'Luke 2:9–10','The angel reassured the shepherds and brought good news of great joy.'],
['Can you name one gift the wise men brought to Jesus?','Gold, frankincense, or myrrh',['Gold','Frankincense','Myrrh','Any one of the three gifts'],'Matthew 2:11','The wise men worshiped Jesus and gave gifts of gold, frankincense, and myrrh. Accept any one gift.'],
['Whom did the wise men bow down and worship?','Jesus',['The child Jesus','The newborn King'],'Matthew 2:11','The wise men bowed down and worshiped Jesus when they found him with Mary.'],
['Whom were the great company of angels praising?','God',[],'Luke 2:13–14','A great heavenly company joined the angel and praised God.'],
['What does the name Immanuel mean?','God with us',['God is with us'],'Matthew 1:23','Matthew explains that Immanuel means God with us.']
],
medium:[
['What was the name of the angel God sent to Mary?','Gabriel',[],'Luke 1:26–31','God sent Gabriel to tell Mary that she would have a son named Jesus.'],
['In what town was Mary living when Gabriel visited her?','Nazareth',['Nazareth in Galilee'],'Luke 1:26–27','Gabriel came to Mary in Nazareth, a town in Galilee.'],
['Why did Joseph travel to Bethlehem with Mary?','To register for a census',['To be counted','For the census'],'Luke 2:1–5','A census required people to register. Joseph went to Bethlehem, his family’s town.'],
['Joseph belonged to the family line of which king?','King David',['David'],'Luke 2:4','Joseph went to Bethlehem because he belonged to David’s family line.'],
['How did an angel first tell Joseph not to be afraid to take Mary as his wife?','In a dream',['The angel appeared in a dream'],'Matthew 1:20–21','An angel appeared to Joseph in a dream and explained God’s plan for the child.'],
['According to the angel, why was Joseph to name the baby Jesus?','He would save his people from their sins',['He would save people from sin'],'Matthew 1:21','The angel said Jesus would save his people from their sins.'],
['How did Mary respond when Gabriel explained God’s plan?','She agreed to serve God and accepted his message',['She said she was the Lord’s servant','She said let it be as God said'],'Luke 1:38','Mary trusted God and said she was the Lord’s servant.'],
['Which relative did Mary visit after Gabriel’s message?','Elizabeth',['Elisabeth'],'Luke 1:36, 39–40','Mary traveled to visit Elizabeth, who was also expecting a baby.'],
['What was the name of Elizabeth’s husband?','Zechariah',['Zacharias'],'Luke 1:5','Elizabeth’s husband Zechariah served as a priest.'],
['What was the name of Elizabeth’s baby, who would prepare people for Jesus?','John',['John the Baptist'],'Luke 1:13–17, 57–63','Elizabeth and Zechariah named their son John, just as the angel had instructed.'],
['The angel called Jesus a Savior. What two titles did the angel also use?','Christ and Lord',['Messiah and Lord','The Messiah, the Lord'],'Luke 2:11','The angel announced a Savior who is Christ, or Messiah, the Lord.'],
['What did Mary do with the things the shepherds told her?','She treasured them and thought about them in her heart',['She pondered them in her heart','She kept them in her heart'],'Luke 2:17–19','Mary treasured what she heard and thought deeply about these things.'],
['From which direction did the wise men come to Jerusalem?','The east',['From the east'],'Matthew 2:1','Matthew says wise men came from the east looking for the newborn king.'],
['Which king was troubled when the wise men asked about the newborn king?','Herod',['King Herod'],'Matthew 2:1–3','King Herod was troubled when he heard the wise men’s question about the child.'],
['Why did the wise men return home by a different route?','God warned them in a dream not to return to Herod',['They were warned in a dream','To avoid Herod after a warning'],'Matthew 2:12','After a warning in a dream, the wise men went home by another route.']
],
hard:[
['Which Roman emperor ordered the census mentioned in Luke’s account?','Caesar Augustus',['Augustus'],'Luke 2:1','Luke places Jesus’ birth during the time of the census ordered by Caesar Augustus.'],
['Who was governor of Syria when the census mentioned by Luke took place?','Quirinius',['Cyrenius'],'Luke 2:2','Luke names Quirinius, also written Cyrenius in some translations, as governor of Syria.'],
['Which prophet’s words about Bethlehem did the religious leaders refer to when advising Herod?','Micah',[],'Micah 5:2; Matthew 2:4–6','The leaders pointed to the prophecy that a ruler for Israel would come from Bethlehem.'],
['To which country did Joseph take Mary and Jesus after an angel warned him about Herod?','Egypt',[],'Matthew 2:13–15','Joseph obeyed the warning and took the child and his mother to safety in Egypt.'],
['Who took baby Jesus in his arms at the temple and praised God after waiting to see the Messiah?','Simeon',[],'Luke 2:25–32','Simeon was led to the temple, where he saw Jesus and praised God for his salvation.'],
['Which prophetess thanked God at the temple and spoke about the child Jesus?','Anna',[],'Luke 2:36–38','Anna worshiped at the temple and told others about Jesus when she saw him.'],
['What birds did Mary and Joseph bring as the offering described when they took Jesus to Jerusalem?','A pair of turtledoves or two young pigeons',['Two turtledoves','Two young pigeons','Two doves'],'Luke 2:22–24','Luke records the offering as a pair of turtledoves or two young pigeons, according to the law.'],
['What did Gabriel say about how long Jesus’ kingdom would last?','His kingdom would never end',['It would have no end','Forever'],'Luke 1:32–33','Gabriel told Mary that Jesus would reign and that his kingdom would have no end.'],
['Does Matthew say the wise men found Jesus in a house or at a manger?','In a house',['A house'],'Matthew 2:11','Matthew describes the wise men entering a house. The manger belongs to Luke’s account of the shepherds’ visit.'],
['Does Matthew tell us exactly how many wise men visited Jesus?','No, the number is not given',['The Bible does not say','We are not told'],'Matthew 2:1–12','Matthew names three kinds of gifts but does not state how many wise men brought them.']
]};
const questions=Object.entries(rows).flatMap(([difficulty,list])=>list.map(([question,answer,alternatives,reference,explanation],i)=>({id:`nativity-${difficulty}-${i+1}`,difficulty,question,answer,alternatives,reference,explanation})));
if(typeof module!=='undefined')module.exports=questions;else root.NATIVITY_QUESTIONS=questions;
})(typeof window!=='undefined'?window:globalThis);
