import { useState, useEffect, useCallback, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   THEME
═══════════════════════════════════════════════════════ */
const G = "#C9A84C", GL = "#E8D49A", W = "#F0EDE6", BG = "#070707", C1 = "#0C0C0A", C2 = "#111110";
const PREMIUM_PRICE = "4.99";

/* ═══════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════ */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #070707; min-height: 100vh; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb { background: #C9A84C44; border-radius: 2px; }
  @keyframes fadeUp   { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes shimmer  { 0% { background-position:-300% center; } 100% { background-position:300% center; } }
  @keyframes spin     { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  @keyframes pulse    { 0%,100% { opacity:.35; } 50% { opacity:1; } }
  @keyframes glow     { 0%,100% { box-shadow:0 0 10px #C9A84C15; } 50% { box-shadow:0 0 28px #C9A84C55; } }
  @keyframes slideIn  { from { transform:translateX(-100%); } to { transform:translateX(0); } }
  .fu { animation: fadeUp  .55s ease both; }
  .fi { animation: fadeIn  .35s ease both; }
  input[type=range] { -webkit-appearance:none; appearance:none; height:2px; outline:none; border-radius:2px; cursor:pointer; }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:14px; height:14px; border-radius:50%; background:#C9A84C; cursor:pointer; border:2px solid #070707; box-shadow:0 0 8px #C9A84C88; }
  textarea, select, input { font-family:'Cormorant Garamond',Georgia,serif; }
  textarea:focus, select:focus, input:focus { outline: none; }

  /* Hover utilities — avoids JS style mutation */
  .card-btn { transition: border-color .2s, background .2s; }
  .card-btn:hover { border-color: #C9A84C66 !important; background: #141412 !important; }
  .card-btn:hover .name-label { color: #E8D49A !important; }
  .tab-btn { transition: color .2s; }
  .tab-btn:hover { color: #C9A84C !important; }
  .nav-btn { transition: background .2s, border-color .2s; }
  .nav-btn:hover { background: #C9A84C18 !important; border-color: #C9A84C44 !important; }
  .gold-btn { transition: background .25s, color .25s; font-family:'Cinzel',serif; text-transform:uppercase; letter-spacing:3px; cursor:pointer; border:1px solid #C9A84C; color:#C9A84C; background:transparent; }
  .gold-btn:hover:not(:disabled) { background:#C9A84C; color:#080808; }
  .gold-btn:disabled { opacity:.4; cursor:not-allowed; }
  .gold-btn-sm { transition: background .25s, color .25s; font-family:'Cinzel',serif; text-transform:uppercase; letter-spacing:2px; cursor:pointer; border:1px solid #C9A84C; color:#C9A84C; background:transparent; font-size:10px; }
  .gold-btn-sm:hover:not(:disabled) { background:#C9A84C; color:#080808; }
  .gold-btn-sm:disabled { opacity:.4; cursor:not-allowed; }
  .member-card { background:#0E0E0C; border:1px solid #C9A84C18; transition:border-color .2s, background .2s; cursor:pointer; }
  .member-card:hover { border-color:#C9A84C55 !important; background:#141210 !important; }
  .party-grid-card { transition:border-color .2s, background .2s; cursor:pointer; }
  .party-grid-card:hover { border-color:#C9A84C55 !important; background:#161410 !important; }
  .shimmer-text { background:linear-gradient(135deg,#5C3D0A,#E8D49A,#C9A84C,#E8D49A,#5C3D0A); background-size:200% auto; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation:shimmer 4s linear infinite; }
`;

/* ═══════════════════════════════════════════════════════
   FIGURE DATA
═══════════════════════════════════════════════════════ */
const F = (y, d, a, b, q) => ({ y, d, a, b, q });

const FIGS = {
  // RULER PARTY
  "Julius Caesar": F("100–44 BC","Military · Politics","emperor","Roman general and dictator who conquered Gaul and transformed the Republic's last years through martial genius and political acumen.","Veni, vidi, vici."),
  "Augustus": F("63 BC–14 AD","Politics · Governance","emperor","First Roman Emperor who crafted the Pax Romana and transformed a fractured republic into an empire that lasted five centuries.","Make haste slowly."),
  "Alexander the Great": F("356–323 BC","Military · Conquest","emperor","Macedonian king who created the largest empire of antiquity by age 32, fusing Greek and Eastern cultures in his wake.","There is nothing impossible to him who will try."),
  "Napoleon Bonaparte": F("1769–1821","Military · Law","emperor","French general and emperor who reshaped Europe, codified law in the Napoleonic Code, and embodied the will to power in history's most dramatic career.","Impossible is a word found only in the dictionary of fools."),
  "Lee Kuan Yew": F("1923–2015","Politics · Governance","emperor","Singapore's founding father who transformed a third-world city-state into a global financial hub through disciplined, unsentimental governance.","I have never been overconcerned with popularity."),
  "Cyrus the Great": F("600–530 BC","Leadership · Diplomacy","emperor","Persian king famed for the first declaration of human rights, governing vast peoples through tolerance and wisdom rather than terror.","Do not do unto others what you do not wish done to yourself."),
  "Genghis Khan": F("1162–1227","Military · Conquest","warrior","Mongolian conqueror who unified the steppes and built the largest contiguous land empire, enabling unprecedented Silk Road trade.","Conquering the world on horseback is easy; it is dismounting and governing that is hard."),
  "Sun Tzu": F("544–496 BC","Military · Strategy","warrior","Chinese general and strategist whose Art of War remains the foundational text on conflict, deception, and adaptive thinking.","Supreme excellence consists in breaking the enemy's resistance without fighting."),
  "Benjamin Franklin": F("1706–1790","Politics · Science","philosopher","American polymath, Founding Father, inventor, and master diplomat whose wit and pragmatism helped birth a nation.","An investment in knowledge pays the best interest."),
  "Frederick the Great": F("1712–1786","Military · Governance","emperor","Prussian king, military genius, and Enlightenment philosopher who corresponded with Voltaire and elevated Prussia to European greatness.","The greatest and noblest pleasure which men can have in this world is to discover new truths."),
  // STOIC PARTY
  "Marcus Aurelius": F("121–180 AD","Philosophy · Governance","philosopher","Roman Emperor and Stoic philosopher whose Meditations remain the most intimate record of Stoic practice under the weight of supreme power.","You have power over your mind, not outside events."),
  "Epictetus": F("50–135 AD","Philosophy","philosopher","Born a slave, became antiquity's most powerful voice on inner freedom and the dichotomy of control at the heart of Stoicism.","It's not what happens to you, but how you react that matters."),
  "Seneca": F("4 BC–65 AD","Philosophy · Literature","philosopher","Roman statesman, playwright, and Stoic philosopher whose Letters on Ethics remain urgently relevant to modern life.","It is not that I am brave, but that I know what is not worth fearing."),
  "Zeno of Citium": F("334–262 BC","Philosophy","philosopher","Founder of Stoic philosophy, who taught in Athens that virtue alone constitutes happiness and all external things are indifferent.","Happiness is a good flow of life."),
  "Chrysippus": F("279–206 BC","Philosophy · Logic","philosopher","The second founder of Stoicism who systematized Stoic logic, ethics, and physics across more than 700 works.","The universe itself is God."),
  "Cato the Younger": F("95–46 BC","Politics · Ethics","philosopher","Roman senator whose uncompromising Stoic virtue made him the embodiment of republican integrity against Caesar's rise.","I would rather be wrong with Plato than right with his enemies."),
  "Cleanthes": F("330–230 BC","Philosophy","philosopher","Stoic philosopher who succeeded Zeno and wrote the Hymn to Zeus, linking Stoicism to a cosmic religious vision.","Lead me, Zeus, and you too, Destiny."),
  "Musonius Rufus": F("30–100 AD","Philosophy · Education","philosopher","Roman Stoic who argued that women deserve identical philosophical education to men and that practice is the very core of philosophy.","Of pleasures, those which occur most rarely give the most delight."),
  // GERMAN IDEALIST PARTY
  "Immanuel Kant": F("1724–1804","Philosophy · Ethics","philosopher","Prussian philosopher whose Critique of Pure Reason revolutionized epistemology and whose categorical imperative grounds modern ethics.","Act only according to that maxim by which you can also will it to be a universal law."),
  "G.W.F. Hegel": F("1770–1831","Philosophy · History","philosopher","German idealist who developed dialectical thought and saw history as the unfolding of Geist (Spirit) toward self-realization.","Nothing great in the world has been accomplished without passion."),
  "Arthur Schopenhauer": F("1788–1860","Philosophy","philosopher","German philosopher who argued the world is driven by blind Will, and that art, asceticism, and compassion offer paths beyond suffering.","Talent hits a target no one else can hit; genius hits a target no one else can see."),
  "Friedrich Nietzsche": F("1844–1900","Philosophy · Literature","philosopher","Radical German philosopher who declared the death of God, championed the Übermensch, and revalued all values with passionate intensity.","That which does not kill me makes me stronger."),
  "Martin Heidegger": F("1889–1976","Philosophy","philosopher","German philosopher whose Being and Time transformed ontology by asking the fundamental question of Being within human thrownness.","Man acts as though he were the shaper and master of language, while in fact language remains the master of man."),
  "Karl Marx": F("1818–1883","Philosophy · Economics","philosopher","German philosopher and economist whose materialist conception of history and critique of capitalism shaped the modern world's political landscape.","The philosophers have only interpreted the world; the point is to change it."),
  "Johann Gottlieb Fichte": F("1762–1814","Philosophy","philosopher","Post-Kantian idealist who grounded all reality in the self-positing I, greatly influencing German Romanticism and nationalism.","I act, therefore I am."),
  "Friedrich Schelling": F("1775–1854","Philosophy · Nature","philosopher","German idealist who developed a philosophy of nature as living mind, deeply influencing Romanticism and later existentialism.","Without contradiction, there is no life, no movement, no progress."),
  "Edmund Husserl": F("1859–1938","Philosophy","philosopher","Founder of phenomenology who sought to return philosophy to the things themselves through careful description of consciousness.","Genuine philosophy consists in the radical questioning of presuppositions."),
  // EASTERN TRADITION PARTY
  "Lao Tzu": F("6th c. BC","Philosophy · Spirituality","sage","Legendary author of the Tao Te Ching who founded Taoism, teaching that effortless action (wu wei) and the Way underlie all reality.","The journey of a thousand miles begins with a single step."),
  "Confucius": F("551–479 BC","Philosophy · Ethics","sage","Chinese teacher whose emphasis on ritual, filial piety, and virtue shaped East Asian civilization for over two and a half millennia.","It does not matter how slowly you go as long as you do not stop."),
  "Zhuangzi": F("369–286 BC","Philosophy","sage","Taoist philosopher who dissolved boundaries between dream and waking, self and cosmos, through luminous paradoxical stories.","Once upon a time, I dreamt I was a butterfly."),
  "Buddha": F("563–483 BC","Spirituality · Philosophy","prophet","Siddhartha Gautama, who attained enlightenment under the Bodhi tree and taught the Four Noble Truths and Eightfold Path to liberation from suffering.","The mind is everything. What you think, you become."),
  "Nagarjuna": F("2nd c. AD","Philosophy · Buddhism","sage","Founder of Madhyamaka Buddhism who demonstrated the emptiness (sunyata) of all phenomena, revolutionizing Buddhist metaphysics.","The nature of things is to have no nature."),
  "Adi Shankaracharya": F("788–820 AD","Philosophy · Vedanta","prophet","Indian philosopher who consolidated Advaita Vedanta, the doctrine of non-dualism that identifies the individual self with Brahman.","Brahman is real, the world is illusory."),
  "Rumi": F("1207–1273","Mysticism · Poetry","poet","Persian Sufi mystic and poet whose Masnavi speaks of the soul's longing for divine love with unparalleled lyrical power.","Out beyond ideas of wrongdoing and rightdoing, there is a field. I'll meet you there."),
  "Dogen": F("1200–1253","Buddhism · Philosophy","sage","Japanese Zen master who founded the Soto school and taught that practice and enlightenment are not separate but utterly one.","To study the self is to forget the self."),
  "Swami Vivekananda": F("1863–1902","Vedanta · Spirituality","prophet","Indian monk who brought Vedanta and Yoga to the West at the 1893 Parliament of Religions, inspiring modern Hindu thought worldwide.","Arise, awake, and stop not till the goal is reached."),
  "Sri Aurobindo": F("1872–1950","Philosophy · Yoga","prophet","Indian philosopher and yogi who developed Integral Yoga and envisioned humanity's evolution toward a supramental consciousness.","The spiritual life is the flower of a perfect life."),
  // CHRISTIAN SOCIETAL PARTY
  "Jesus": F("7 BC–30 AD","Spirituality · Ethics","prophet","Founder of Christianity whose Sermon on the Mount, parables, and radical ethic of love and forgiveness transformed Western civilization.","Love one another as I have loved you."),
  "Saint Augustine": F("354–430 AD","Theology · Philosophy","prophet","Bishop of Hippo whose Confessions and City of God synthesized Christian faith with Platonic philosophy for the Western tradition.","Our heart is restless, until it repose in Thee."),
  "Thomas Aquinas": F("1225–1274","Theology · Philosophy","philosopher","Dominican friar whose Summa Theologica synthesized Aristotle and Christian theology, forming the bedrock of Catholic intellectual life.","The things that we love tell us what we are."),
  "Saint Francis of Assisi": F("1181–1226","Spirituality · Nature","prophet","Italian mystic who renounced wealth and preached to birds and beasts in a life of joyful poverty and radical compassion.","Start by doing what is necessary; then what is possible; and suddenly you are doing the impossible."),
  "Blaise Pascal": F("1623–1662","Mathematics · Theology","scientist","French mathematician and theologian whose Pensées grapple with human wretchedness and the famous wager on God's existence.","The heart has its reasons which reason does not know."),
  "Søren Kierkegaard": F("1813–1855","Philosophy · Theology","philosopher","Danish philosopher considered the first existentialist, who argued faith requires a leap beyond reason into the Absurd.","The most common form of despair is not being who you are."),
  "C.S. Lewis": F("1898–1963","Theology · Literature","poet","Oxford scholar and Christian apologist whose Mere Christianity and Narnia Chronicles made complex theology accessible and beautiful.","You can't go back and change the beginning, but you can start where you are and change the ending."),
  "Meister Eckhart": F("1260–1328","Mysticism · Theology","mystic","German Dominican mystic who taught radical detachment and the spark of God within the soul, anticipating later mystical traditions.","The eye through which I see God is the same eye through which God sees me."),
  "Dietrich Bonhoeffer": F("1906–1945","Theology · Ethics","prophet","German theologian and resistance fighter who died at Nazi hands, writing on costly grace and faith lived in a secular world.","Not to speak is to speak. Not to act is to act."),
  // ISLAMIC SOCIETAL PARTY
  "Al-Ghazali": F("1058–1111","Theology · Mysticism","prophet","Persian theologian who reconciled Sufism and orthodox Islam in Ihya Ulum al-Din, the greatest work of Islamic spiritual literature.","Knowledge without action is wastefulness and action without knowledge is foolishness."),
  "Ibn Rushd": F("1126–1198","Philosophy · Medicine","philosopher","Andalusian polymath known as Averroes who wrote the definitive commentaries on Aristotle, bridging Islamic and European thought.","Ignorance leads to fear, fear leads to hatred, and hatred leads to violence."),
  "Ibn Sina": F("980–1037","Medicine · Philosophy","scientist","Persian polymath whose Canon of Medicine was the standard medical text in Europe for 600 years and who advanced Aristotelian philosophy.","The knowledge of anything is not acquired without knowledge of its causes."),
  "Al-Farabi": F("872–950 AD","Philosophy · Music","philosopher","Islamic philosopher who harmonized Plato and Aristotle, called the Second Teacher after Aristotle in the Islamic tradition.","The excellent city resembles the perfect and healthy body."),
  "Ibn Khaldun": F("1332–1406","History · Sociology","philosopher","Arab historian whose Muqaddimah founded the philosophy of history and sociology, analyzing the rise and fall of civilizations.","He who finds a new path is a pathfinder."),
  "Omar Khayyam": F("1048–1131","Poetry · Mathematics","poet","Persian mathematician, astronomer, and poet whose Rubaiyat celebrate wine, love, and the mystery of existence with stunning economy.","Be happy for this moment. This moment is your life."),
  "Al-Kindi": F("801–873 AD","Philosophy · Science","scientist","First Arab philosopher who introduced Greek philosophical methods into Islamic thought, earning the title Philosopher of the Arabs.","Seek knowledge from the cradle to the grave."),
  "Ibn Taymiyyah": F("1263–1328","Theology · Law","prophet","Sunni scholar and reformer whose strict return to Quran and Sunnah made him controversial but enormously influential in Islamic thought.","A man's dignity, virtue and nobility lie in his knowledge, reason and morals."),
  // RATIONALISTS & ANALYSTS
  "René Descartes": F("1596–1650","Philosophy · Math","scientist","Father of modern philosophy who sought indubitable certainty, finding it in cogito ergo sum and inaugurating the scientific worldview.","I think, therefore I am."),
  "Baruch Spinoza": F("1632–1677","Philosophy · Ethics","philosopher","Dutch philosopher who identified God with Nature and built an entirely rational ethics from geometric axioms with remarkable rigor.","Desire is the very essence of man."),
  "Gottfried Leibniz": F("1646–1716","Philosophy · Math","scientist","German polymath who independently invented calculus, proposed the monadology, and argued this is the best of all possible worlds.","Music is the pleasure the human mind experiences from counting without being aware that it is counting."),
  "John Locke": F("1632–1704","Philosophy · Politics","philosopher","English philosopher who grounded political legitimacy in consent and natural rights, directly inspiring the American and French revolutions.","The mind is furnished with ideas by experience alone."),
  "David Hume": F("1711–1776","Philosophy","philosopher","Scottish empiricist and skeptic who denied causal necessity and rational religion, laying the essential foundation of empiricism.","Reason is, and ought only to be, the slave of the passions."),
  "Bertrand Russell": F("1872–1970","Philosophy · Math","philosopher","British philosopher and logician who founded analytic philosophy and was a lifelong champion of reason, pacifism, and civil liberties.","The good life is one inspired by love and guided by knowledge."),
  "Karl Popper": F("1902–1994","Philosophy · Science","philosopher","Austrian philosopher who proposed falsifiability as the criterion of science and attacked totalitarianism in The Open Society.","Our knowledge can only be finite, while our ignorance must necessarily be infinite."),
  "John Stuart Mill": F("1806–1873","Philosophy · Politics","philosopher","British utilitarian philosopher who championed liberty, women's rights, and the greatest happiness principle with unmatched clarity.","All good things which exist are the fruits of originality."),
  "Francis Bacon": F("1561–1626","Philosophy · Science","scientist","English philosopher who founded the scientific method of induction and inveighed against the idols that cloud human reasoning.","Knowledge is power."),
  "Voltaire": F("1694–1778","Philosophy · Literature","poet","French Enlightenment writer and polemicist who championed reason, religious tolerance, and civil liberties against the Church and absolutism.","Judge a man by his questions rather than his answers."),
  // ARTISTS & SCIENTISTS
  "Leonardo da Vinci": F("1452–1519","Art · Science","scientist","Florentine polymath who embodied the Renaissance ideal — painter of the Mona Lisa, engineer, anatomist, and visionary of flight.","Learning never exhausts the mind."),
  "Albert Einstein": F("1879–1955","Physics","scientist","German-Swiss physicist whose Theories of Relativity overturned Newton and revealed the fabric of spacetime itself.","Imagination is more important than knowledge."),
  "Isaac Newton": F("1643–1727","Physics · Math","scientist","English physicist who discovered gravity, founded classical mechanics, and co-invented calculus during 18 months of enforced isolation.","If I have seen further, it is by standing upon the shoulders of giants."),
  "Nikola Tesla": F("1856–1943","Electrical Engineering","scientist","Serbian-American inventor who developed alternating current and envisioned wireless energy transmission and a unified field.","The present is theirs; the future, for which I really worked, is mine."),
  "J. Robert Oppenheimer": F("1904–1967","Physics","scientist","American physicist and director of the Manhattan Project who became the tortured conscience of the atomic age.","Now I am become Death, the destroyer of worlds."),
  "Werner Heisenberg": F("1901–1976","Physics","scientist","German physicist whose uncertainty principle showed that the more precisely we know position, the less we know momentum — reality is inherently uncertain.","The first gulp from the glass of natural sciences will turn you into an atheist."),
  "Charles Darwin": F("1809–1882","Biology · Naturalism","scientist","English naturalist whose On the Origin of Species proposed natural selection as evolution's mechanism, transforming science and theology.","It is not the strongest of the species that survives, but the most adaptable."),
  "Marie Curie": F("1867–1934","Physics · Chemistry","scientist","Polish-French physicist who discovered polonium and radium, won two Nobel Prizes, and opened science's doors to women.","Nothing in life is to be feared, only to be understood."),
  "Richard Feynman": F("1918–1988","Physics","scientist","American physicist who pioneered quantum electrodynamics, legendary for explaining complex physics with irresistible clarity and joy.","The first principle is that you must not fool yourself — and you are the easiest person to fool."),
  "Galileo Galilei": F("1564–1642","Physics · Astronomy","scientist","Italian astronomer who confirmed the heliocentric model, pioneered experimental science, and faced the Inquisition for truth.","In questions of science, the authority of a thousand is not worth the humble reasoning of a single individual."),
  // ATHLETICS & ENTERTAINMENT
  "Bruce Lee": F("1940–1973","Martial Arts · Philosophy","warrior","Martial artist and philosopher who transcended technique to teach that the highest mastery is formlessness and honest self-expression.","Empty your mind, be formless, shapeless — like water."),
  "Muhammad Ali": F("1942–2016","Boxing · Activism","warrior","Three-time world heavyweight champion who transcended sport through defiant wit, political courage, and an almost supernatural self-belief.","Float like a butterfly, sting like a bee."),
  "Miyamoto Musashi": F("1584–1645","Martial Arts · Philosophy","warrior","Japanese swordsman who went undefeated in 61 duels and wrote The Book of Five Rings, a strategic classic for all domains.","There is nothing outside of yourself that can ever enable you to get better, stronger, richer, quicker, or smarter."),
  "Garry Kasparov": F("1963–","Chess · Politics","performer","Russian chess grandmaster who held the world championship for 15 years and became an outspoken critic of authoritarian power.","The ability to work hard for days on end without losing focus is a talent."),
  "Pelé": F("1940–2022","Football","performer","Brazilian footballer considered the greatest of all time, winner of three World Cups, who transformed football into a global celebration of joy.","Success is no accident. It is hard work, perseverance, learning, sacrifice."),
  "Michael Jordan": F("1963–","Basketball","warrior","American basketball player whose six championships, relentless competitiveness, and revolutionary athleticism made him the standard of greatness.","I've failed over and over and over again in my life. And that is why I succeed."),
  "Charlie Chaplin": F("1889–1977","Film · Comedy","performer","British filmmaker who invented the Tramp and used physical comedy to expose the cruelty of modernity to mass audiences worldwide.","Life is a tragedy when seen in close-up, but a comedy in long-shot."),
  "Kobe Bryant": F("1978–2020","Basketball","warrior","American basketball player whose Mamba Mentality — absolute obsession with craft — inspired a generation to pursue excellence at any cost.","The most important thing is to try and inspire people."),
  "Ayrton Senna": F("1960–1994","Motorsport","warrior","Brazilian Formula 1 driver of transcendent genius who described his greatest laps as moments of pure consciousness beyond rational thought.","And suddenly I realised that I was no longer driving the car consciously."),
  "Robin Williams": F("1951–2014","Comedy · Acting","performer","American comedian and actor of miraculous improvisational genius who used humor to illuminate loneliness, connection, and the human condition.","You're only given a little spark of madness. You mustn't lose it."),
  // SPIRIT & SOUL
  "Paramahansa Yogananda": F("1893–1952","Yoga · Spirituality","mystic","Indian yogi who brought Kriya Yoga to the West through Autobiography of a Yogi, one of the most widely read spiritual classics ever written.","Change yourself and you have done your part in changing the world."),
  "Ramana Maharshi": F("1879–1950","Advaita · Self-Inquiry","mystic","South Indian sage who taught Self-inquiry ('Who am I?') as the direct path to liberation and drew thousands to the holy mountain Arunachala.","Your own Self-realization is the greatest service you can render the world."),
  "Sri Yukteswar": F("1855–1936","Yoga · Astrology","mystic","Indian yogi and astrologer, guru of Yogananda, whose The Holy Science reconciled Eastern and Western scriptures with scholarly precision.","Wisdom is better protected by silence than by a chain of words."),
  "Babaji": F("est. unknown","Kriya Yoga","mystic","Immortal yogi of the Himalayas described by Yogananda as an ageless master who continuously revives the ancient science of Kriya Yoga.","Seek the company of the wise, for wisdom is contagious."),
  "Lahiri Mahasaya": F("1828–1895","Kriya Yoga","mystic","Bengali yogi and householder-master who reintroduced Kriya Yoga into modern India after receiving initiation from Babaji in the Himalayas.","Banat, banat, ban jai — Doing, doing, soon done."),
  "Roy Eugene Davis": F("1931–2019","Kriya Yoga","mystic","American disciple of Yogananda who taught Kriya Yoga in the West for over six decades with quiet, steady, and devoted transmission.","Live by highest ideals, be practical, serve lovingly, and meditate effectively."),
  "Mahatma Gandhi": F("1869–1948","Politics · Ethics","prophet","Indian independence leader who demonstrated the power of non-violent resistance (Satyagraha), inspiring civil rights movements around the world.","Be the change you wish to see in the world."),
  "John the Baptist": F("1st c. BC/AD","Spirituality","prophet","Jewish prophet who prepared the way for Jesus through baptism in the Jordan and called for radical repentance and moral renewal.","Repent, for the kingdom of heaven is at hand."),
  "Neem Karoli Baba": F("c.1900–1973","Bhakti Yoga","mystic","Indian saint revered by Ram Dass and Steve Jobs who embodied unconditional love and demonstrated extraordinary powers in service.","Love everyone, serve everyone, remember God."),
  "Padre Pio": F("1887–1968","Mysticism · Catholicism","mystic","Italian Franciscan friar who bore the stigmata for 50 years and was renowned for bilocation, prophecy, and spiritual healing.","Pray, hope, and don't worry."),
  // EXISTENTIALISTS
  "Jean-Paul Sartre": F("1905–1980","Existentialism","philosopher","French existentialist who declared existence precedes essence, and that radical freedom entails radical responsibility with absolutely no excuses.","We are condemned to be free."),
  "Simone de Beauvoir": F("1908–1986","Existentialism · Feminism","philosopher","French philosopher who applied existentialism to women's oppression in The Second Sex, foundational to all subsequent feminist thought.","One is not born, but rather becomes, a woman."),
  "Albert Camus": F("1913–1960","Absurdism · Literature","poet","French-Algerian novelist and philosopher who argued that life has no inherent meaning and our response to this absurdity defines us.","One must imagine Sisyphus happy."),
  "Franz Kafka": F("1883–1924","Literature · Existentialism","poet","Czech writer whose surreal fiction — The Metamorphosis, The Trial — captured the alienation and absurdity of modern bureaucratic life with uncanny precision.","There is infinite hope, but not for us."),
  "Fyodor Dostoevsky": F("1821–1881","Literature · Philosophy","poet","Russian novelist who plumbed the psychology of suffering, free will, and faith in Crime and Punishment and The Brothers Karamazov.","Pain and suffering are always inevitable for a large intelligence."),
  "Viktor Frankl": F("1905–1997","Existentialism · Psychology","philosopher","Austrian psychiatrist who survived Auschwitz and founded logotherapy, arguing that the last human freedom is the choice of attitude.","Everything can be taken from a man but one thing: the last of the human freedoms."),
  "Samuel Beckett": F("1906–1989","Literature · Absurdism","poet","Irish playwright whose Waiting for Godot dramatized the absurd human condition with tragicomic sparseness that shook 20th-century theatre.","Ever tried. Ever failed. No matter. Try again. Fail again. Fail better."),
  "Karl Jaspers": F("1883–1969","Existentialism · Psychiatry","philosopher","German psychiatrist and philosopher who explored boundary situations, communication, and the irreducible mystery of Existenz.","The question is not what we can see, but what sees."),
  // ENTREPRENEURS & INVESTORS
  "John D. Rockefeller": F("1839–1937","Oil · Philanthropy","merchant","Founder of Standard Oil, history's greatest industrial monopoly, and the wealthiest private citizen ever — who later gave most of it away.","I know of nothing more despicable and pathetic than a man who devotes all his hours to making money."),
  "Warren Buffett": F("1930–","Investing","merchant","Chairman of Berkshire Hathaway and the greatest long-term investor in history, whose patient value investing and folksy wisdom are legendary.","Price is what you pay. Value is what you get."),
  "Steve Jobs": F("1955–2011","Technology · Design","merchant","Co-founder of Apple who fused technology and liberal arts to create the iPhone, Mac, and Pixar through relentless perfectionism.","The only way to be truly satisfied is to do great work."),
  "Andrew Carnegie": F("1835–1919","Steel · Philanthropy","merchant","Scottish-American industrialist who dominated the steel industry and gave away 90% of his fortune, endowing 2,500 libraries worldwide.","No man will make a great leader who wants to do it all himself."),
  "Henry Ford": F("1863–1947","Manufacturing","merchant","Founder of Ford Motor Company who invented the moving assembly line and made the automobile accessible to ordinary American families.","Whether you think you can, or think you can't — you're right."),
  "Thomas Edison": F("1847–1931","Invention","scientist","American inventor with 1,093 patents, who famously described genius as 1% inspiration and 99% perspiration and proved it across a lifetime.","I have not failed. I've just found 10,000 ways that won't work."),
  "Jeff Bezos": F("1964–","E-commerce · Space","merchant","Founder of Amazon and Blue Origin, driven by relentless customer obsession, long-term thinking, and a Day 1 mentality.","We are stubborn on vision. We are flexible on details."),
  "Elon Musk": F("1971–","Technology · Space","merchant","Founder of SpaceX and Tesla who pursues multiplanetary civilization and sustainable energy with relentless, urgent obsession.","If you're not failing, you're not innovating enough."),
  "Bill Gates": F("1955–","Technology · Philanthropy","merchant","Co-founder of Microsoft who put a computer on every desk and later turned to defeating global disease with the Gates Foundation.","Your most unhappy customers are your greatest source of learning."),
  "Charlie Munger": F("1924–2023","Investing · Mental Models","philosopher","Warren Buffett's partner at Berkshire who built a latticework of mental models across disciplines for clear thinking and sound judgment.","Invert, always invert: turn a situation or problem upside down."),
  // LITERARY & POETIC
  "William Shakespeare": F("1564–1616","Drama · Poetry","poet","English playwright who created the most profound dramatic literature in the language, plumbing every human emotion with unmatched psychological depth.","All the world's a stage."),
  "Homer": F("c.800 BC","Epic Poetry","poet","Legendary Greek poet credited with the Iliad and Odyssey, the two foundation stones of Western literary and moral tradition.","The blade itself incites to deeds of violence."),
  "Dante Alighieri": F("1265–1321","Poetry · Theology","poet","Italian poet whose Divine Comedy mapped the entire medieval cosmos through Hell, Purgatory, and Paradise with visionary force.","In the middle of the journey of our life I came to myself within a dark wood."),
  "Leo Tolstoy": F("1828–1910","Literature · Ethics","sage","Russian novelist whose War and Peace and Anna Karenina are unmatched in scope and psychological depth, later turned to radical Christian anarchism.","All great literature is one of two stories: a man goes on a journey, or a stranger comes to town."),
  "Walt Whitman": F("1819–1892","Poetry","poet","American poet whose Leaves of Grass celebrated democracy, the body, and the cosmos in free verse that transformed modern poetry.","I am large; I contain multitudes."),
  "Rainer Maria Rilke": F("1875–1926","Poetry","poet","Austrian poet of transcendent sensitivity whose Duino Elegies and Letters to a Young Poet guide souls toward inner transformation.","The only journey is the one within."),
  "Victor Hugo": F("1802–1885","Literature · Politics","poet","French novelist who wrote Les Misérables and The Hunchback of Notre-Dame, championing the oppressed with sweeping romantic force.","To love beauty is to see light."),
  "Edgar Allan Poe": F("1809–1849","Literature · Poetry","poet","American writer who invented the detective story and the psychological horror tale, exploring madness, death, and beauty in rhythmic prose.","All that we see or seem is but a dream within a dream."),
  "Jorge Luis Borges": F("1899–1986","Literature","poet","Argentine writer whose labyrinthine fictions — infinite libraries, mirrors, labyrinths — explored infinity, identity, and the nature of story itself.","A writer must think that whatever happens to him or her is a resource."),
  "Oscar Wilde": F("1854–1900","Literature · Wit","poet","Irish playwright and wit who concealed profound moral insight behind sparkling paradoxes and championed the total autonomy of art.","Be yourself; everyone else is already taken."),
  // POLITICAL ECONOMY
  "Adam Smith": F("1723–1790","Economics · Ethics","philosopher","Scottish economist whose Wealth of Nations founded modern economics and whose Theory of Moral Sentiments grounded markets in sympathy.","It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner."),
  "John Maynard Keynes": F("1883–1946","Economics","philosopher","British economist who argued that government spending can stabilize economies in downturns, reshaping 20th-century policy across the world.","In the long run we are all dead."),
  "Friedrich Hayek": F("1899–1992","Economics · Philosophy","philosopher","Austrian economist who argued that prices encode dispersed knowledge no central planner can replicate, championing free markets and individual liberty.","The curious task of economics is to demonstrate to men how little they really know about what they imagine they can design."),
  "Thomas Hobbes": F("1588–1679","Political Philosophy","philosopher","English philosopher who argued that without sovereign authority, life is solitary, poor, nasty, brutish, and short, founding modern political science.","The condition of man is a condition of war of everyone against everyone."),
  "Jean-Jacques Rousseau": F("1712–1778","Political Philosophy","philosopher","Swiss-French philosopher who argued man is born free but everywhere in chains, and that society corrupts natural human goodness.","Man is born free, and everywhere he is in chains."),
  "Niccolò Machiavelli": F("1469–1527","Political Philosophy","emperor","Florentine diplomat whose The Prince gave unsentimental advice on power, making him the first modern political thinker of the Western tradition.","It is better to be feared than loved, if you cannot be both."),
  "Hannah Arendt": F("1906–1975","Political Philosophy","philosopher","German-American philosopher who analyzed totalitarianism and the banality of evil, and developed a profound theory of human action and plurality.","The sad truth is that most evil is done by people who never make up their minds to be good or evil."),
  "Max Weber": F("1864–1920","Sociology · Economics","philosopher","German sociologist who explained capitalism's rise through the Protestant ethic and analyzed power, bureaucracy, and the disenchantment of the world.","Politics is a strong and slow boring of hard boards."),
  "Alexis de Tocqueville": F("1805–1859","Political Philosophy","philosopher","French historian who analyzed Democracy in America with extraordinary prescience, identifying both its promise and its tyrannical tendencies.","The greatness of America lies not in being more enlightened than any other nation, but rather in her ability to repair her faults."),
  // ANCIENT PHILOSOPHY
  "Socrates": F("470–399 BC","Philosophy","philosopher","Athenian philosopher who practised dialectical inquiry and died for the examined life, leaving no writings but the dialogues of his student Plato.","The unexamined life is not worth living."),
  "Plato": F("428–348 BC","Philosophy","philosopher","Athenian philosopher who founded the Academy and posited the Theory of Forms — that ultimate reality is abstract, eternal, and unchanging.","The measure of a man is what he does with power."),
  "Aristotle": F("384–322 BC","Philosophy · Science","philosopher","Philosopher who founded logic, natural science, ethics, and rhetoric — the first great systematic thinker and encyclopedist of the Western tradition.","We are what we repeatedly do. Excellence is not an act but a habit."),
  "Pythagoras": F("570–495 BC","Math · Philosophy","philosopher","Greek philosopher and mathematician who founded a religious brotherhood based on the mystical properties of numbers and numerical harmonics.","Number is the ruler of forms and ideas and the cause of gods and daemons."),
  "Heraclitus": F("535–475 BC","Philosophy","philosopher","Pre-Socratic philosopher who declared all is flux, fire is the fundamental substance, and hidden harmony unifies all opposites.","You cannot step into the same river twice."),
  "Democritus": F("460–370 BC","Philosophy · Science","philosopher","Pre-Socratic philosopher who proposed that all matter consists of indivisible atoms in empty space — an astonishing anticipation of modern physics.","Nothing exists except atoms and empty space; everything else is opinion."),
  "Diogenes of Sinope": F("412–323 BC","Philosophy · Cynicism","philosopher","Athenian Cynic who lived in a barrel, asked Alexander the Great to step out of his sunlight, and mocked all convention with radical authenticity.","I am a citizen of the world."),
  "Plotinus": F("204–270 AD","Neoplatonism","mystic","Neoplatonic philosopher who described the soul's return to the ineffable One through contemplation, bridging Plato and mystical Christianity.","Never stop working to obtain the vision of the Good."),
  "Epicurus": F("341–270 BC","Philosophy · Ethics","philosopher","Athenian philosopher who taught that happiness lies in simple pleasures, friendship, and freedom from fear — not hedonism but serene tranquility.","Do not spoil what you have by desiring what you have not."),
};

/* ═══════════════════════════════════════════════════════
   PARTIES — 15 factions
═══════════════════════════════════════════════════════ */
const PT = (sym, name, short, desc, members) => ({ sym, name, short, desc, members });

const PARTIES = {
  RP:  PT("⚔","Ruler Party","Rulers & Warriors","The great rulers, generals, and strategists who shaped civilizations and held power with deliberate intent.",["Julius Caesar","Augustus","Alexander the Great","Napoleon Bonaparte","Lee Kuan Yew","Cyrus the Great","Genghis Khan","Sun Tzu","Benjamin Franklin","Frederick the Great"]),
  SP:  PT("Λ","Stoic Party","Stoic Philosophers","Masters of the inner citadel who taught that virtue is the only good and that we govern only our own responses to the world.",["Marcus Aurelius","Epictetus","Seneca","Zeno of Citium","Chrysippus","Cato the Younger","Cleanthes","Musonius Rufus"]),
  GIP: PT("Ω","German Idealist Party","German Idealists","Thinkers of the German intellectual tradition who explored consciousness, history, will, and the nature of Being itself.",["Immanuel Kant","G.W.F. Hegel","Arthur Schopenhauer","Friedrich Nietzsche","Martin Heidegger","Karl Marx","Johann Gottlieb Fichte","Friedrich Schelling","Edmund Husserl"]),
  ETP: PT("☯","Eastern Tradition Party","Eastern Wisdom","Philosophers, mystics, and sages of Chinese, Indian, and Sufi traditions whose wisdom arose from the East's profound inner life.",["Lao Tzu","Confucius","Zhuangzi","Buddha","Nagarjuna","Adi Shankaracharya","Rumi","Dogen","Swami Vivekananda","Sri Aurobindo"]),
  CSP: PT("✝","Christian Societal Party","Christian Thinkers","The theologians, mystics, and philosophers who shaped Christian thought and Western civilization through Christ's radical ethic of love.",["Jesus","Saint Augustine","Thomas Aquinas","Saint Francis of Assisi","Blaise Pascal","Søren Kierkegaard","C.S. Lewis","Meister Eckhart","Dietrich Bonhoeffer"]),
  ISP: PT("◌","Islamic Societal Party","Islamic Scholars","Orthodox and classical Islamic scholars, philosophers, and scientists who built the great edifice of Islamic civilization.",["Al-Ghazali","Ibn Rushd","Ibn Sina","Al-Farabi","Ibn Khaldun","Omar Khayyam","Al-Kindi","Ibn Taymiyyah"]),
  RnA: PT("∑","Rationalists & Analysts","Rationalists","Analytical philosophers and rationalists who trust reason and evidence as the only reliable guides to truth.",["René Descartes","Baruch Spinoza","Gottfried Leibniz","John Locke","David Hume","Bertrand Russell","Karl Popper","John Stuart Mill","Francis Bacon","Voltaire"]),
  AnS: PT("∞","Artists & Scientists","Art & Science","Scientists, inventors, and artists whose discoveries and creations expanded the very boundaries of what humans can know and make.",["Leonardo da Vinci","Albert Einstein","Isaac Newton","Nikola Tesla","J. Robert Oppenheimer","Werner Heisenberg","Charles Darwin","Marie Curie","Richard Feynman","Galileo Galilei"]),
  PAE: PT("★","Athletics & Entertainment","Performers & Athletes","Athletes, martial artists, and performers who transcended their crafts to teach mastery, presence, and the will to excellence.",["Bruce Lee","Muhammad Ali","Miyamoto Musashi","Garry Kasparov","Pelé","Michael Jordan","Charlie Chaplin","Kobe Bryant","Ayrton Senna","Robin Williams"]),
  SSP: PT("✦","Spirit & Soul","Spirit & Soul","Mystics, saints, and spiritual masters who pointed beyond mind and body to the ineffable ground of pure being.",["Paramahansa Yogananda","Ramana Maharshi","Sri Yukteswar","Babaji","Lahiri Mahasaya","Roy Eugene Davis","Mahatma Gandhi","John the Baptist","Neem Karoli Baba","Padre Pio"]),
  PEX: PT("∅","Party of Existentialism","Existentialists","Thinkers who confronted the Absurd, radical freedom, and the anguish of existence without final comfort or comforting certainty.",["Jean-Paul Sartre","Simone de Beauvoir","Albert Camus","Franz Kafka","Fyodor Dostoevsky","Viktor Frankl","Samuel Beckett","Karl Jaspers"]),
  EIP: PT("◈","Entrepreneurs & Investors","Entrepreneurs","Industrialists, inventors, and investors who built empires of commerce and transformed the material world through vision and sustained risk.",["John D. Rockefeller","Warren Buffett","Steve Jobs","Andrew Carnegie","Henry Ford","Thomas Edison","Jeff Bezos","Elon Musk","Bill Gates","Charlie Munger"]),
  LPP: PT("✒","Literary & Poetic Party","Poets & Writers","Writers and poets who gave language to the deepest human experiences, creating the stories by which civilization remembers itself.",["William Shakespeare","Homer","Dante Alighieri","Leo Tolstoy","Walt Whitman","Rainer Maria Rilke","Victor Hugo","Edgar Allan Poe","Jorge Luis Borges","Oscar Wilde"]),
  PEP: PT("⚖","Political Economy Party","Political Economists","Economists and political philosophers who analysed power, markets, and the ordering of human societies with systematic rigor.",["Adam Smith","John Maynard Keynes","Friedrich Hayek","Thomas Hobbes","Jean-Jacques Rousseau","Niccolò Machiavelli","Hannah Arendt","Max Weber","Alexis de Tocqueville"]),
  ANC: PT("φ","Ancient Philosophy Party","Ancient Philosophers","Foundational thinkers of antiquity — Greek and Roman — who first asked the questions that philosophy has been answering ever since.",["Socrates","Plato","Aristotle","Pythagoras","Heraclitus","Democritus","Diogenes of Sinope","Plotinus","Epicurus"]),
};
const PARTY_IDS = Object.keys(PARTIES);

/* ═══════════════════════════════════════════════════════
   PORTRAIT — generative SVG medallion per figure
═══════════════════════════════════════════════════════ */
function nh(s) { return Math.abs(s.split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 0)); }

function Portrait({ name, size = 70 }) {
  const fig = FIGS[name] || {};
  const arch = fig.a || 'philosopher';
  const h = nh(name);
  const fw = 16 + (h % 4);
  const fh = 19 + (h % 4);
  const ey = 40 + (h % 3);
  const es = 5 + (h % 3);
  const my = ey + 16 + (h % 3);
  const beard = h % 3 > 0;
  const longHair = h % 4 > 1;
  const eyeW = 2.5 + (h % 2) * 0.5;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="39" fill="#0A0A08" />
      <circle cx="40" cy="40" r="38" fill="none" stroke="#C9A84C" strokeWidth="1" />
      <path d={`M8 78 Q40 ${64 + (h % 4)} 72 78`} stroke="#C9A84C" strokeWidth="3" opacity=".45" />
      <rect x="36" y="62" width="8" height="8" rx="2" fill="#C9A84C" opacity=".55" />
      {(arch === 'sage' || arch === 'mystic' || arch === 'prophet' || arch === 'poet' || longHair) &&
        <ellipse cx="40" cy="44" rx={fw + 8} ry={fh + 8} fill="#C9A84C" opacity=".25" />}
      <ellipse cx="40" cy="43" rx={fw} ry={fh} fill="#C9A84C" opacity=".88" />
      {arch === 'emperor' && <>
        {[-18, -9, 0, 9, 18].map((a, i) => {
          const x = 40 + Math.sin(a * Math.PI / 180) * 14, y = 25 - Math.cos(a * Math.PI / 180) * 3;
          return <ellipse key={i} cx={x} cy={y} rx="3.5" ry="5.5" fill={i === 2 ? "#E8D49A" : "#C9A84C"} opacity=".9" transform={`rotate(${a} ${x} ${y})`} />;
        })}
        <circle cx="40" cy="22" r="2.5" fill="#E8D49A" opacity=".95" />
      </>}
      {(arch === 'sage' || arch === 'prophet') && beard &&
        <ellipse cx="40" cy={my + 7} rx="9" ry="10" fill="#C9A84C" opacity=".45" />}
      {arch === 'mystic' && <>
        <circle cx="40" cy="26" r="17" fill="none" stroke="#E8D49A" strokeWidth=".8" strokeDasharray="3,2.5" opacity=".6" />
        <circle cx="40" cy="26" r="14" fill="none" stroke="#E8D49A" strokeWidth=".4" opacity=".3" />
      </>}
      {arch === 'prophet' && <ellipse cx="40" cy="28" rx="17" ry="9" fill="#C9A84C" opacity=".18" />}
      {arch === 'warrior' && <>
        <path d={`M${40 - es - 4} ${ey - 4} L${40 - es} ${ey - 7}`} stroke="#0A0A08" strokeWidth="2" />
        <path d={`M${40 + es + 4} ${ey - 4} L${40 + es} ${ey - 7}`} stroke="#0A0A08" strokeWidth="2" />
      </>}
      {arch === 'scientist' && <>
        <ellipse cx={40 - es} cy={ey} rx="4.5" ry="3.5" fill="none" stroke="#0A0A08" strokeWidth="1.2" />
        <ellipse cx={40 + es} cy={ey} rx="4.5" ry="3.5" fill="none" stroke="#0A0A08" strokeWidth="1.2" />
        <line x1={40 - es + 4.5} y1={ey} x2={40 + es - 4.5} y2={ey} stroke="#0A0A08" strokeWidth="1.2" />
      </>}
      {arch === 'merchant' && <>
        <path d={`M34 ${my + 8} L40 ${my + 14} L46 ${my + 8}`} fill="#C9A84C" opacity=".4" />
        <path d={`M34 ${my + 8} L40 ${my + 12} L46 ${my + 8}`} stroke="#0A0A08" strokeWidth="1" fill="none" />
      </>}
      {arch !== 'emperor' && arch !== 'sage' && arch !== 'prophet' && arch !== 'poet' && !longHair &&
        <path d={`M${40 - fw} ${43 - fh + 4} Q${40 - fw - 2} ${43 - fh - 5} 40 ${43 - fh - 3} Q${40 + fw + 2} ${43 - fh - 5} ${40 + fw} ${43 - fh + 4}`} fill="#C9A84C" opacity=".55" />}
      {arch === 'poet' && <>
        <path d={`M${40 - fw + 2} ${43 - fh + 2} Q${40 - fw - 8} 30 ${40 - fw - 2} 55`} fill="#C9A84C" opacity=".3" />
        <path d={`M${40 + fw - 2} ${43 - fh + 2} Q${40 + fw + 8} 30 ${40 + fw + 2} 55`} fill="#C9A84C" opacity=".3" />
      </>}
      <ellipse cx={40 - es} cy={ey} rx={eyeW} ry="2.2" fill="#0A0A08" />
      <ellipse cx={40 + es} cy={ey} rx={eyeW} ry="2.2" fill="#0A0A08" />
      <circle cx={40 - es + 1} cy={ey - 1} r=".7" fill="#C9A84C" opacity=".5" />
      <circle cx={40 + es + 1} cy={ey - 1} r=".7" fill="#C9A84C" opacity=".5" />
      <path d={`M40 ${ey + 5} L${40 - 3} ${ey + 11} L${40 + 3} ${ey + 11}`} stroke="#0A0A08" strokeWidth=".9" opacity=".7" />
      {arch === 'warrior' || arch === 'emperor'
        ? <line x1={40 - 5} y1={my} x2={40 + 5} y2={my} stroke="#0A0A08" strokeWidth="1.5" />
        : <path d={`M${40 - 5} ${my} Q40 ${my + 3} ${40 + 5} ${my}`} stroke="#0A0A08" strokeWidth="1.3" fill="none" />}
      {(arch === 'philosopher' || arch === 'sage') && beard && <>
        {[-3, -1, 0, 1, 3].map(dx =>
          <path key={dx} d={`M${40 + dx * 2} ${my + 2} Q${40 + dx * 3} ${my + 9} ${40 + dx * 2} ${my + 13}`} stroke="#C9A84C" strokeWidth="1.2" opacity=".5" />
        )}
      </>}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   STORAGE
═══════════════════════════════════════════════════════ */
const DEFAULT_STATE = { headOfParliament: null, premium: false, promptsUsed: 0, promptMonth: '', sessions: [] };

function useStorage() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get('parliament-v2');
        if (r) setState(JSON.parse(r.value));
      } catch (e) {}
      finally { setLoaded(true); }
    })();
  }, []);
  const save = useCallback(async (ns) => {
    setState(ns);
    try { await window.storage.set('parliament-v2', JSON.stringify(ns)); } catch (e) {}
  }, []);
  return [state, save, loaded];
}

/* ═══════════════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════════════ */
function curMonth() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; }
function isLocked(setAt) {
  if (!setAt) return false;
  const u = new Date(setAt); u.setMonth(u.getMonth() + 4);
  return new Date() < u;
}
function unlockDate(setAt) {
  const d = new Date(setAt); d.setMonth(d.getMonth() + 4);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
function getPromptInfo(st, premium) {
  const m = curMonth();
  if (st.promptMonth !== m) return { allowed: true, remaining: premium ? '∞' : 4 };
  const u = st.promptsUsed || 0;
  return { allowed: premium || u < 4, remaining: premium ? '∞' : Math.max(0, 4 - u) };
}
function normalizeW(raw) {
  const tot = PARTY_IDS.reduce((s, k) => s + (raw[k] || 0), 0);
  if (tot === 0) return Object.fromEntries(PARTY_IDS.map(k => [k, 1 / 15]));
  let n = Object.fromEntries(PARTY_IDS.map(k => [k, (raw[k] || 0) / tot]));
  for (let p = 0; p < 8; p++) {
    let ex = 0, un = [];
    for (const k of PARTY_IDS) { if (n[k] > 0.4) { ex += n[k] - 0.4; n[k] = 0.4; } else un.push(k); }
    if (ex < .0001 || !un.length) break;
    const us = un.reduce((s, k) => s + n[k], 0);
    if (us < .0001) break;
    for (const k of un) n[k] += ex * (n[k] / us);
  }
  return n;
}

/* ═══════════════════════════════════════════════════════
   SHARED UI
═══════════════════════════════════════════════════════ */
function Orn({ my = 16 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: `${my}px 0` }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right,transparent,${G}55)` }} />
      <span style={{ color: G, fontSize: 12, opacity: .7 }}>✦</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left,transparent,${G}55)` }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   BIO MODAL — overlay, never early return
═══════════════════════════════════════════════════════ */
function BioModal({ name, partyId, onClose }) {
  const fig = FIGS[name] || {};
  const party = partyId ? PARTIES[partyId] : null;
  return (
    <div onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: '#000000CC', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn .2s ease' }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: '#0E0E0C', border: `1px solid ${G}77`, maxWidth: 520, width: '100%', padding: '36px', position: 'relative', animation: 'fadeUp .3s ease' }}>
        <button onClick={onClose}
          style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', color: `${W}55`, fontSize: 20, cursor: 'pointer', lineHeight: 1 }}>✕</button>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 20 }}>
          <div style={{ width: 76, height: 76, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}66`, flexShrink: 0 }}>
            <Portrait name={name} size={76} />
          </div>
          <div style={{ paddingTop: 4 }}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 19, fontWeight: 700, color: GL, letterSpacing: .5 }}>{name}</div>
            <div style={{ fontSize: 13, color: `${W}55`, fontStyle: 'italic', marginTop: 3 }}>{fig.y || 'Unknown era'}</div>
            <div style={{ fontSize: 10, color: G, fontFamily: "'Cinzel',serif", letterSpacing: 2, marginTop: 4, textTransform: 'uppercase' }}>{fig.d || ''}</div>
          </div>
        </div>
        {party && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', border: `1px solid ${G}22`, marginBottom: 16 }}>
            <span style={{ color: G, fontSize: 13 }}>{party.sym}</span>
            <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, color: `${W}55`, textTransform: 'uppercase' }}>{party.short}</span>
          </div>
        )}
        <Orn my={12} />
        <p style={{ fontSize: 15, lineHeight: 1.85, color: `${W}CC`, fontWeight: 300, marginBottom: 14, fontFamily: "'Cormorant Garamond',serif" }}>
          {fig.b || 'A great mind of history.'}
        </p>
        {fig.q && (
          <blockquote style={{ borderLeft: `2px solid ${G}55`, paddingLeft: 16, fontSize: 15, fontStyle: 'italic', color: `${G}CC`, lineHeight: 1.7, fontFamily: "'Cormorant Garamond',serif" }}>
            "{fig.q}"
          </blockquote>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PREMIUM MODAL
═══════════════════════════════════════════════════════ */
function PremiumModal({ onClose, onSubscribe }) {
  const [step, setStep] = useState(0);
  const [card, setCard] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);

  const features = [
    "Unlimited sessions per month",
    "Change Head of Parliament at any time",
    "Customize party leaders freely",
    "Add your own figures to any party",
    "Priority AI response quality",
    "Full session archive access",
  ];

  async function handlePay() {
    if (!name.trim() || card.replace(/\s/g, '').length < 16) return;
    setBusy(true);
    await new Promise(r => setTimeout(r, 1800));
    setBusy(false);
    onSubscribe();
  }

  return (
    <div onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: '#000000E0', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: '#0E0E0C', border: `1px solid ${G}`, maxWidth: 480, width: '100%', animation: 'fadeUp .3s ease' }}>
        <div style={{ background: 'linear-gradient(135deg,#12100A,#1A1400)', padding: '26px 30px', borderBottom: `1px solid ${G}33` }}>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 4, color: G, textTransform: 'uppercase', marginBottom: 6 }}>Mind-Parliament</div>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 22, color: GL, fontWeight: 700 }}>Premium Membership</div>
          <div style={{ marginTop: 6 }}>
            <span style={{ fontFamily: "'Cinzel',serif", fontSize: 28, color: G, fontWeight: 900 }}>${PREMIUM_PRICE}</span>
            <span style={{ fontSize: 13, color: `${W}55`, fontStyle: 'italic' }}> / month</span>
          </div>
        </div>
        <div style={{ padding: '22px 30px' }}>
          {step === 0 && <>
            <div style={{ marginBottom: 22 }}>
              {features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${G}11` }}>
                  <span style={{ color: G, fontSize: 11 }}>✦</span>
                  <span style={{ fontSize: 14, color: `${W}BB`, fontFamily: "'Cormorant Garamond',serif" }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="gold-btn-sm" style={{ padding: '9px 20px' }} onClick={onClose}>Cancel</button>
              <button className="gold-btn-sm" style={{ padding: '9px 20px' }} onClick={() => setStep(1)}>Subscribe →</button>
            </div>
          </>}
          {step === 1 && <>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, color: `${G}99`, textTransform: 'uppercase', marginBottom: 16 }}>Payment Details — Demo Mode</div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, color: `${W}44`, textTransform: 'uppercase', marginBottom: 6 }}>Cardholder Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name"
                style={{ width: '100%', background: '#141412', border: `1px solid ${G}33`, color: W, fontSize: 15, padding: '10px 14px' }} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, color: `${W}44`, textTransform: 'uppercase', marginBottom: 6 }}>Card Number</label>
              <input value={card} onChange={e => setCard(e.target.value.replace(/[^0-9\s]/g, '').slice(0, 19))} placeholder="0000 0000 0000 0000"
                style={{ width: '100%', background: '#141412', border: `1px solid ${G}33`, color: W, fontSize: 15, padding: '10px 14px', fontFamily: 'monospace' }} />
            </div>
            <div style={{ fontSize: 11, color: `${W}33`, fontStyle: 'italic', marginBottom: 14 }}>⚠ Demo prototype — no real charge will occur.</div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="gold-btn-sm" style={{ padding: '9px 20px' }} onClick={() => setStep(0)}>Back</button>
              <button className="gold-btn-sm" style={{ padding: '9px 20px' }}
                disabled={busy || !name.trim() || card.replace(/\s/g, '').length < 16} onClick={handlePay}>
                {busy ? 'Processing…' : 'Activate Premium →'}
              </button>
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════════════════ */
function Sidebar({ open, onClose, sessions, screen, setScreen }) {
  if (!open) return null;
  const navItems = [
    { label: 'Party Assembly', icon: '⚔', s: 'parties' },
    { label: 'Head of Parliament', icon: '👑', s: 'head' },
    { label: 'New Session', icon: '✦', s: 'setup' },
  ];
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: '#000000AA', zIndex: 98 }} />
      <div style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: 290, background: '#0C0C0A', borderRight: `1px solid ${G}33`, zIndex: 99, display: 'flex', flexDirection: 'column', animation: 'slideIn .3s ease' }}>
        <div style={{ padding: '22px 22px 14px', borderBottom: `1px solid ${G}22` }}>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 8, letterSpacing: 4, color: `${G}77`, textTransform: 'uppercase' }}>Mind-Parliament</div>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 16, fontWeight: 700, color: W, marginTop: 4 }}>Navigation</div>
        </div>
        <div style={{ padding: '14px 14px 0' }}>
          {navItems.map(n => (
            <button key={n.s} className="nav-btn"
              onClick={() => { setScreen(n.s); onClose(); }}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', background: screen === n.s ? `${G}18` : 'transparent', border: `1px solid ${screen === n.s ? G + '44' : 'transparent'}`, cursor: 'pointer', marginBottom: 4, textAlign: 'left' }}>
              <span style={{ color: G, fontSize: 14, width: 20, textAlign: 'center' }}>{n.icon}</span>
              <span style={{ fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: 1, color: screen === n.s ? GL : `${W}77`, textTransform: 'uppercase' }}>{n.label}</span>
            </button>
          ))}
        </div>
        {sessions && sessions.length > 0 && <>
          <Orn my={14} />
          <div style={{ padding: '0 14px', flex: 1, overflowY: 'auto' }}>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}66`, textTransform: 'uppercase', marginBottom: 10, paddingLeft: 4 }}>Session Archive</div>
            {[...sessions].reverse().map((s, i) => (
              <div key={i} style={{ padding: '10px 12px', marginBottom: 3, background: '#111110', border: `1px solid ${G}18` }}>
                <div style={{ fontSize: 10, color: `${G}88`, fontFamily: "'Cinzel',serif", letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>{new Date(s.date).toLocaleDateString()}</div>
                <div style={{ fontSize: 13, color: `${W}77`, fontStyle: 'italic', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', fontFamily: "'Cormorant Garamond',serif" }}>"{s.question}"</div>
              </div>
            ))}
          </div>
        </>}
        <div style={{ padding: '14px 20px', borderTop: `1px solid ${G}18`, fontSize: 11, color: `${W}33`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>
          All counsel is suggestion only.<br />You must make your own decision.
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   PARTIES SCREEN
═══════════════════════════════════════════════════════ */
function PartiesScreen({ onChooseHead, onNewSession }) {
  const [selected, setSelected] = useState(null); // party id
  const [bio, setBio] = useState(null);            // figure name
  const [bioParty, setBioParty] = useState(null);  // party id for bio

  function openBio(name, partyId) { setBio(name); setBioParty(partyId); }
  function closeBio() { setBio(null); setBioParty(null); }

  // ─── PARTY DETAIL VIEW ───────────────────────────────────────────────────
  if (selected) {
    const p = PARTIES[selected];
    return (
      <div style={{ padding: '36px 28px', maxWidth: 820, margin: '0 auto' }}>
        {/* Conditionally render BioModal as overlay */}
        {bio && <BioModal name={bio} partyId={bioParty} onClose={closeBio} />}

        <button onClick={() => setSelected(null)}
          style={{ background: 'none', border: 'none', color: `${G}77`, cursor: 'pointer', fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: 2, marginBottom: 26, display: 'flex', alignItems: 'center', gap: 8, textTransform: 'uppercase', padding: 0 }}>
          ← All Parties
        </button>

        <div className="fu" style={{ display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 26 }}>
          <div style={{ width: 56, height: 56, border: `1px solid ${G}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: G, fontSize: 22 }}>{p.sym}</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 22, fontWeight: 700, color: W, letterSpacing: .5 }}>{p.name}</div>
            <div style={{ fontSize: 13, color: `${W}44`, fontStyle: 'italic', marginTop: 3 }}>{p.short}</div>
          </div>
        </div>
        <p style={{ fontSize: 15, color: `${W}77`, lineHeight: 1.85, fontStyle: 'italic', marginBottom: 28, fontWeight: 300, fontFamily: "'Cormorant Garamond',serif" }}>{p.desc}</p>
        <Orn my={8} />
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}77`, textTransform: 'uppercase', margin: '20px 0 14px' }}>
          Members — click any figure to learn more
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 3 }}>
          {p.members.map(name => {
            const fig = FIGS[name] || {};
            return (
              <button key={name} className="member-card"
                onClick={() => openBio(name, selected)}
                style={{ padding: '13px 14px', display: 'flex', alignItems: 'center', gap: 11, textAlign: 'left', width: '100%' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}33`, flexShrink: 0 }}>
                  <Portrait name={name} size={44} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="name-label" style={{ fontFamily: "'Cinzel',serif", fontSize: 12, color: GL, fontWeight: 600, letterSpacing: .3 }}>{name}</div>
                  <div style={{ fontSize: 11, color: `${W}44`, fontStyle: 'italic', marginTop: 2 }}>{fig.y || ''}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ─── PARTY GRID VIEW ─────────────────────────────────────────────────────
  return (
    <div style={{ padding: '36px 28px 80px', maxWidth: 920, margin: '0 auto' }}>
      {/* BioModal overlay (if somehow opened from grid level) */}
      {bio && <BioModal name={bio} partyId={bioParty} onClose={closeBio} />}

      <div className="fu" style={{ textAlign: 'center', marginBottom: 44 }}>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 4, color: `${G}77`, textTransform: 'uppercase', marginBottom: 10 }}>The Assembly</div>
        <h1 style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(24px,4vw,40px)', fontWeight: 900, lineHeight: 1.2 }}>
          <span className="shimmer-text">Fifteen Factions of History</span>
        </h1>
        <p style={{ fontSize: 15, color: `${W}55`, fontStyle: 'italic', marginTop: 10, fontFamily: "'Cormorant Garamond',serif" }}>
          Select a party to meet its members. Click any member to read their story.
        </p>
        <Orn my={20} />
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="gold-btn" style={{ fontSize: 11, padding: '12px 28px' }} onClick={onChooseHead}>
            👑 Choose Head of Parliament
          </button>
          <button className="gold-btn" style={{ fontSize: 11, padding: '12px 28px' }} onClick={onNewSession}>
            ✦ Convene a Session
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 3 }}>
        {PARTY_IDS.map((id, idx) => {
          const p = PARTIES[id];
          return (
            <button key={id} className="party-grid-card"
              onClick={() => setSelected(id)}
              style={{ background: idx % 2 ? '#0E0E0C' : '#111110', border: `1px solid ${G}22`, padding: '18px 20px', textAlign: 'left', animation: `fadeUp ${.3 + idx * .04}s ease both` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 11 }}>
                <div style={{ width: 38, height: 38, border: `1px solid ${G}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ color: G, fontSize: 17 }}>{p.sym}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "'Cinzel',serif", fontSize: 11, fontWeight: 700, color: W, letterSpacing: .3, lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: `${W}44`, fontStyle: 'italic', marginTop: 1 }}>{p.members.length} members</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: `${W}55`, lineHeight: 1.65, fontStyle: 'italic', fontWeight: 300, marginBottom: 10, fontFamily: "'Cormorant Garamond',serif" }}>
                {p.desc.slice(0, 85)}…
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                {p.members.slice(0, 3).map(m => (
                  <span key={m} style={{ fontSize: 10, color: `${W}44`, padding: '2px 7px', border: `1px solid ${G}18`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>{m}</span>
                ))}
                {p.members.length > 3 && (
                  <span style={{ fontSize: 10, color: `${G}66`, padding: '2px 7px', fontFamily: "'Cinzel',serif", letterSpacing: 1 }}>+{p.members.length - 3}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   HEAD OF PARLIAMENT SCREEN
═══════════════════════════════════════════════════════ */
function HeadScreen({ storedState, onSet, premium, onPremium, onBack }) {
  const [chosen, setChosen] = useState(storedState?.name || null);
  const [search, setSearch] = useState('');
  const [bio, setBio] = useState(null);

  const locked = storedState && isLocked(storedState.setAt) && !premium;
  const allFigures = Object.keys(FIGS).sort();
  const filtered = search.trim()
    ? allFigures.filter(n => n.toLowerCase().includes(search.toLowerCase()))
    : allFigures;

  function handleConfirm() {
    if (!chosen || locked) return;
    onSet({ name: chosen, setAt: new Date().toISOString() });
  }

  return (
    <div style={{ padding: '36px 28px 80px', maxWidth: 780, margin: '0 auto' }}>
      {/* Bio modal overlay */}
      {bio && <BioModal name={bio} partyId={null} onClose={() => setBio(null)} />}

      <button onClick={onBack}
        style={{ background: 'none', border: 'none', color: `${G}77`, cursor: 'pointer', fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: 2, marginBottom: 26, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 8, padding: 0 }}>
        ← Back
      </button>

      <div className="fu" style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 4, color: `${G}77`, textTransform: 'uppercase', marginBottom: 10 }}>The Presiding Voice</div>
        <h2 style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(20px,3vw,34px)', fontWeight: 700, color: W }}>Head of Parliament</h2>
        <p style={{ fontSize: 15, color: `${W}55`, fontStyle: 'italic', marginTop: 10, lineHeight: 1.8, fontWeight: 300, fontFamily: "'Cormorant Garamond',serif" }}>
          The Head presides over every session, opens debate, and guides the final synthesis.
          Once chosen, your Head is locked for 4 months — unless you hold premium membership.
        </p>
      </div>

      {/* Current head banner */}
      {storedState && (
        <div style={{ background: '#111110', border: `1px solid ${G}55`, padding: '18px 22px', marginBottom: 26, animation: 'glow 4s ease infinite' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}77`, flexShrink: 0 }}>
              <Portrait name={storedState.name} size={56} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}77`, textTransform: 'uppercase', marginBottom: 5 }}>Current Head of Parliament</div>
              <div style={{ fontFamily: "'Cinzel',serif", fontSize: 20, color: GL, fontWeight: 700 }}>{storedState.name}</div>
              {locked && (
                <div style={{ fontSize: 12, color: `${W}44`, fontStyle: 'italic', marginTop: 3, fontFamily: "'Cormorant Garamond',serif" }}>
                  Locked until {unlockDate(storedState.setAt)}
                </div>
              )}
            </div>
          </div>
          {locked && !premium && (
            <div style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, color: `${W}44`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>
                Upgrade to Premium to change your Head at any time.
              </span>
              <button className="gold-btn-sm" style={{ padding: '8px 18px' }} onClick={onPremium}>
                Upgrade to Premium
              </button>
            </div>
          )}
        </div>
      )}

      {/* Choose from figures — shown when unlocked or no head yet */}
      {(!locked || premium) && (
        <>
          <Orn my={8} />
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}77`, textTransform: 'uppercase', margin: '18px 0 12px' }}>
            Choose from the Assembly
          </div>

          {/* Search */}
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search figures…"
            style={{ width: '100%', background: '#0E0E0C', border: `1px solid ${G}33`, color: W, fontSize: 14, padding: '10px 14px', marginBottom: 12 }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 3, maxHeight: 400, overflowY: 'auto', paddingRight: 4 }}>
            {filtered.map(name => {
              const isChosen = chosen === name;
              return (
                <button key={name} className="member-card"
                  onClick={() => setChosen(name)}
                  style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left', width: '100%', border: `1px solid ${isChosen ? G : `${G}22`}`, background: isChosen ? `${G}15` : '#0E0E0C' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${isChosen ? G : `${G}33`}`, flexShrink: 0 }}>
                    <Portrait name={name} size={36} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="name-label" style={{ fontFamily: "'Cinzel',serif", fontSize: 11, color: isChosen ? GL : W, letterSpacing: .3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
                    <div style={{ fontSize: 10, color: `${W}44`, fontStyle: 'italic' }}>{FIGS[name]?.y || ''}</div>
                  </div>
                  <button onClick={e => { e.stopPropagation(); setBio(name); }}
                    style={{ marginLeft: 'auto', background: 'none', border: 'none', color: `${G}55`, cursor: 'pointer', fontSize: 13, flexShrink: 0, padding: '2px 4px' }} title="View bio">ⓘ</button>
                </button>
              );
            })}
          </div>

          {chosen && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 20, padding: '14px 18px', background: '#111110', border: `1px solid ${G}33` }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}66` }}>
                <Portrait name={chosen} size={40} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: 12, color: GL }}>{chosen}</div>
                <div style={{ fontSize: 12, color: `${W}44`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>Selected as Head of Parliament</div>
              </div>
              <button className="gold-btn" style={{ fontSize: 10, padding: '10px 24px' }} onClick={handleConfirm}>
                Confirm →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SETUP SCREEN
═══════════════════════════════════════════════════════ */
function SetupScreen({ headOfParliament, promptInfo, onConvene, loading, error, onPremium }) {
  const [q, setQ] = useState('');
  const [rawW, setRawW] = useState(Object.fromEntries(PARTY_IDS.map(k => [k, 5])));
  const [expanded, setExpanded] = useState(null);
  const w = normalizeW(rawW);

  return (
    <div style={{ padding: '36px 28px 100px', maxWidth: 880, margin: '0 auto' }}>
      <div className="fu" style={{ marginBottom: 36 }}>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 4, color: `${G}77`, textTransform: 'uppercase', marginBottom: 10 }}>Convene a Session</div>
        <h2 style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(20px,3vw,34px)', fontWeight: 700, color: W }}>Lay Your Question Before the Assembly</h2>

        {headOfParliament && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}55` }}>
              <Portrait name={headOfParliament} size={32} />
            </div>
            <span style={{ fontSize: 13, color: `${W}55`, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>
              Presided by <span style={{ color: GL }}>{headOfParliament}</span>
            </span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
          <div style={{ padding: '4px 12px', border: `1px solid ${promptInfo.allowed ? `${G}44` : '#B86A6A55'}`, background: promptInfo.allowed ? 'transparent' : '#B86A6A11' }}>
            <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', color: promptInfo.allowed ? `${G}88` : '#B86A6A' }}>
              {promptInfo.allowed ? `${promptInfo.remaining} sessions remaining this month` : 'Monthly session limit reached'}
            </span>
          </div>
          {!promptInfo.allowed && (
            <button className="gold-btn-sm" style={{ padding: '6px 14px' }} onClick={onPremium}>Unlock Premium</button>
          )}
        </div>
      </div>

      {/* Question textarea */}
      <div style={{ marginBottom: 36 }}>
        <label style={{ display: 'block', fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', marginBottom: 10 }}>Your Question</label>
        <textarea value={q} onChange={e => setQ(e.target.value)} rows={4}
          placeholder="What dilemma do you bring before the council of ages…"
          style={{ width: '100%', background: '#0E0E0C', border: `1px solid ${G}33`, color: W, fontSize: 17, lineHeight: 1.75, padding: '16px 20px', resize: 'none', fontStyle: q ? 'normal' : 'italic' }}
          onFocus={e => e.target.style.borderColor = `${G}88`}
          onBlur={e => e.target.style.borderColor = `${G}33`} />
      </div>

      {/* Party influence sliders */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', marginBottom: 6 }}>Party Influence</div>
        <p style={{ fontSize: 13, color: `${W}44`, fontStyle: 'italic', marginBottom: 16, fontFamily: "'Cormorant Garamond',serif" }}>
          Adjust the weight of each party's voice. No single party may exceed 40% of the parliament.
        </p>
        <div style={{ display: 'grid', gap: 2 }}>
          {PARTY_IDS.map((id, idx) => {
            const p = PARTIES[id];
            const pct = Math.round(w[id] * 100);
            const isEx = expanded === id;
            const pctColor = pct >= 30 ? G : pct >= 18 ? `${GL}99` : `${W}44`;
            return (
              <div key={id} style={{ background: idx % 2 ? '#0E0E0C' : '#111110', border: `1px solid ${G}18` }}>
                <div style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ color: G, fontSize: 15, width: 20, flexShrink: 0, textAlign: 'center' }}>{p.sym}</span>
                  <div style={{ flex: 1, minWidth: 120 }}>
                    <div style={{ fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: .5, color: W, fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: `${W}44`, fontStyle: 'italic', marginTop: 1 }}>{p.short}</div>
                  </div>
                  <input type="range" min={0} max={10} value={rawW[id]}
                    onChange={e => setRawW(prev => ({ ...prev, [id]: +e.target.value }))}
                    style={{ width: 100, background: `linear-gradient(to right,${G} ${rawW[id] * 10}%,#2a2a28 ${rawW[id] * 10}%)` }} />
                  <div style={{ width: 34, textAlign: 'right', fontFamily: "'Cinzel',serif", fontSize: 12, color: pctColor, fontWeight: 600, flexShrink: 0 }}>{pct}%</div>
                  <button onClick={() => setExpanded(isEx ? null : id)}
                    style={{ background: 'none', border: 'none', color: `${G}55`, cursor: 'pointer', fontSize: 10, padding: '2px 6px', flexShrink: 0 }}>
                    {isEx ? '▲' : '▼'}
                  </button>
                </div>
                {isEx && (
                  <div style={{ padding: '8px 18px 14px 48px', borderTop: `1px solid ${G}11` }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, paddingTop: 6 }}>
                      {p.members.map(m => (
                        <span key={m} style={{ fontSize: 11, color: `${W}44`, padding: '2px 7px', border: `1px solid ${G}18`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>{m}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', height: 3, marginTop: 3, gap: .5 }}>
          {PARTY_IDS.map(id => (
            <div key={id} style={{ flex: w[id], background: G, opacity: .25 + w[id] * 1.5, transition: 'flex .4s ease' }} />
          ))}
        </div>
      </div>

      {error && (
        <div style={{ padding: '12px 18px', border: '1px solid #B86A6A44', background: '#B86A6A0D', color: '#E8A0A0', fontSize: 14, fontStyle: 'italic', marginBottom: 20, fontFamily: "'Cormorant Garamond',serif" }}>
          {error}
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <button className="gold-btn" style={{ fontSize: 11, padding: '13px 36px' }}
          disabled={!q.trim() || loading || !promptInfo.allowed}
          onClick={() => onConvene(q, w)}>
          {loading ? 'Convening…' : '⚔  Open the Parliament'}
        </button>
        <p style={{ marginTop: 14, fontSize: 12, color: `${W}22`, fontStyle: 'italic', fontFamily: "'Cormorant Garamond',serif" }}>
          All counsel is suggestion only. You must make your own decision.
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   LOADING SCREEN
═══════════════════════════════════════════════════════ */
function LoadingScreen({ question }) {
  const [mi, setMi] = useState(0);
  const msgs = [
    "Summoning the assembly across the ages…",
    "The factions deliberate in their chambers…",
    "Party leaders rise to address the council…",
    "The parliament weighs your question…",
    "Wisdom takes shape in the great hall…",
  ];
  useEffect(() => {
    const t = setInterval(() => setMi(i => (i + 1) % msgs.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ minHeight: '78vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <div style={{ textAlign: 'center', maxWidth: 460 }}>
        <div style={{ width: 52, height: 52, border: `1px solid ${G}55`, borderTop: `1px solid ${G}`, borderRadius: '50%', animation: 'spin 1.8s linear infinite', margin: '0 auto 32px' }} />
        <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 4, color: `${G}77`, textTransform: 'uppercase', marginBottom: 14 }}>Session in Progress</div>
        <p style={{ fontSize: 17, color: `${W}77`, fontStyle: 'italic', lineHeight: 1.7, animation: 'pulse 2.2s ease infinite', minHeight: 54, fontFamily: "'Cormorant Garamond',serif" }}>{msgs[mi]}</p>
        <Orn my={22} />
        <p style={{ fontSize: 14, color: `${W}44`, fontStyle: 'italic', lineHeight: 1.75, borderLeft: `2px solid ${G}44`, paddingLeft: 16, textAlign: 'left', fontFamily: "'Cormorant Garamond',serif" }}>"{question}"</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SESSION SCREEN
═══════════════════════════════════════════════════════ */
function SpeechCard({ partyId, leader, position, speech, visible }) {
  const p = PARTIES[partyId];
  const posColor = position === 'support' ? '#6AB87A' : position === 'challenge' ? '#B86A6A' : G;
  const posLabel = position === 'support' ? 'In Favour' : position === 'challenge' ? 'In Challenge' : 'Nuanced';
  return (
    <div style={{ background: '#0E0E0C', border: `1px solid ${G}22`, padding: '22px 26px', marginBottom: 3, opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(14px)', transition: 'opacity .65s ease, transform .65s ease' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}44`, flexShrink: 0 }}>
            <Portrait name={leader} size={44} />
          </div>
          <div>
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 13, fontWeight: 700, color: GL, letterSpacing: .3 }}>{leader}</div>
            <div style={{ fontSize: 11, color: `${W}44`, fontStyle: 'italic', marginTop: 2 }}>{p?.name || partyId}</div>
          </div>
        </div>
        <span style={{ padding: '3px 10px', border: `1px solid ${posColor}44`, fontSize: 9, fontFamily: "'Cinzel',serif", letterSpacing: 2, color: posColor, textTransform: 'uppercase' }}>{posLabel}</span>
      </div>
      <p style={{ fontSize: 16, lineHeight: 1.9, color: `${W}CC`, fontStyle: 'italic', fontWeight: 300, borderLeft: `2px solid ${G}33`, paddingLeft: 16, fontFamily: "'Cormorant Garamond',serif" }}>"{speech}"</p>
    </div>
  );
}

function SessionScreen({ data, question, speaker, weights, onReset }) {
  const [vis, setVis] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => { i++; setVis(i); if (i >= 16) clearInterval(t); }, 750);
    return () => clearInterval(t);
  }, []);
  const r = n => vis > n;

  return (
    <div style={{ color: W, fontFamily: "'Cormorant Garamond',Georgia,serif", paddingBottom: 80 }}>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '36px 24px 0' }}>

        {/* Question banner */}
        <div className="fu" style={{ marginBottom: 36, textAlign: 'center' }}>
          <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}77`, textTransform: 'uppercase', marginBottom: 10 }}>The Question</div>
          <blockquote style={{ fontSize: 'clamp(16px,2.5vw,21px)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.85, color: `${W}CC`, borderLeft: `3px solid ${G}`, paddingLeft: 20, textAlign: 'left' }}>
            "{question}"
          </blockquote>
        </div>

        {/* Speaker opening */}
        {r(0) && (
          <div style={{ background: 'linear-gradient(135deg,#12100A,#1A1400)', border: `1px solid ${G}66`, padding: '26px 30px', marginBottom: 4, animation: 'glow 4s ease infinite', opacity: r(0) ? 1 : 0, transition: 'opacity .65s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 50, height: 50, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}`, flexShrink: 0 }}>
                <Portrait name={speaker} size={50} />
              </div>
              <div>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: `${G}77`, textTransform: 'uppercase' }}>Speaker of the Parliament</div>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: 18, color: GL, fontWeight: 700, marginTop: 3 }}>{speaker}</div>
              </div>
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.9, color: `${W}EE`, fontStyle: 'italic', fontWeight: 300 }}>"{data.speakerOpening}"</p>
          </div>
        )}

        {/* Party leaders elected */}
        {r(1) && <>
          <div style={{ textAlign: 'center', margin: '32px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', margin: '10px 0' }}>Party Leaders Elected for This Question</div>
            <Orn my={8} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 3, marginBottom: 4 }}>
            {PARTY_IDS.filter(id => data.partyLeaders?.[id]).map(id => {
              const pl = data.partyLeaders[id];
              if (!pl?.name) return null;
              return (
                <div key={id} style={{ background: '#111110', border: `1px solid ${G}22`, padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                    <span style={{ color: G, fontSize: 13 }}>{PARTIES[id].sym}</span>
                    <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 1, color: `${G}66`, textTransform: 'uppercase' }}>{Math.round((weights[id] || 0) * 100)}%</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}44`, flexShrink: 0 }}>
                      <Portrait name={pl.name} size={38} />
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Cinzel',serif", fontSize: 11, color: GL, fontWeight: 600 }}>{pl.name}</div>
                      {pl.reason && <div style={{ fontSize: 10, color: `${W}44`, fontStyle: 'italic', marginTop: 1 }}>{pl.reason.slice(0, 55)}…</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>}

        {/* Addresses */}
        {r(2) && <>
          <div style={{ textAlign: 'center', margin: '30px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', margin: '10px 0' }}>Parliamentary Addresses</div>
            <Orn my={8} />
          </div>
        </>}
        {(data.arguments || []).map((a, i) => (
          <SpeechCard key={i} partyId={a.party} leader={a.leader} position={a.position} speech={a.speech} visible={r(2 + i)} />
        ))}

        {/* Opposition */}
        {r(8) && data.opposition && <>
          <div style={{ textAlign: 'center', margin: '30px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: '#B86A6A', textTransform: 'uppercase', margin: '10px 0' }}>The Opposition Rises</div>
            <Orn my={8} />
          </div>
          <div style={{ background: '#1A0808', border: '1px solid #B86A6A44', padding: '22px 26px', marginBottom: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: '1px solid #B86A6A66', flexShrink: 0 }}>
                <Portrait name={data.opposition.leader} size={44} />
              </div>
              <div>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: 13, fontWeight: 700, color: '#E8A0A0' }}>{data.opposition.leader}</div>
                <div style={{ fontSize: 11, color: `${W}44`, fontStyle: 'italic', marginTop: 2 }}>{PARTIES[data.opposition.party]?.name} · Principal Opposition</div>
              </div>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.9, color: `${W}CC`, fontStyle: 'italic', fontWeight: 300, borderLeft: '2px solid #B86A6A55', paddingLeft: 16 }}>"{data.opposition.speech}"</p>
          </div>
        </>}

        {/* Rebuttals */}
        {r(9) && (data.rebuttals || []).length > 0 && <>
          <div style={{ textAlign: 'center', margin: '30px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', margin: '10px 0' }}>Rebuttals</div>
            <Orn my={8} />
          </div>
          {data.rebuttals.map((rb, i) => (
            <div key={i} style={{ background: '#0E0E0C', border: `1px solid ${G}18`, padding: '16px 22px', marginBottom: 3, opacity: r(9 + i) ? 1 : 0, transition: 'opacity .65s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 9 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}33`, flexShrink: 0 }}>
                  <Portrait name={rb.leader} size={34} />
                </div>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: 11, color: `${GL}BB`, fontWeight: 600 }}>{rb.leader}</div>
                <div style={{ fontSize: 11, color: `${W}44`, fontStyle: 'italic' }}>— {PARTIES[rb.party]?.short || rb.party}</div>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: `${W}BB`, fontStyle: 'italic', fontWeight: 300 }}>"{rb.speech}"</p>
            </div>
          ))}
        </>}

        {/* Vote */}
        {r(11) && data.vote && <>
          <div style={{ textAlign: 'center', margin: '30px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', margin: '10px 0' }}>The Vote</div>
            <Orn my={8} />
          </div>
          <div style={{ background: '#111110', border: `1px solid ${G}33`, padding: '22px 26px', marginBottom: 3 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              {PARTY_IDS.map(id => {
                const v = data.vote.breakdown?.[id] || 'abstain';
                const vc = v === 'for' ? '#6AB87A' : v === 'against' ? '#B86A6A' : `${W}44`;
                return (
                  <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ fontSize: 11, color: `${G}77` }}>{PARTIES[id].sym}</span>
                    <span style={{ fontSize: 10, color: `${W}44`, fontFamily: "'Cinzel',serif", letterSpacing: .5 }}>{PARTIES[id].short}</span>
                    <span style={{ padding: '2px 7px', border: `1px solid ${vc}44`, fontSize: 8, fontFamily: "'Cinzel',serif", letterSpacing: 1, color: vc, textTransform: 'uppercase' }}>
                      {v === 'for' ? '✓ For' : v === 'against' ? '✗ Against' : '— Abstain'}
                    </span>
                  </div>
                );
              })}
            </div>
            <Orn my={10} />
            <p style={{ fontSize: 16, color: `${W}DD`, fontFamily: "'Cinzel',serif", letterSpacing: .5, textAlign: 'center' }}>{data.vote.result}</p>
          </div>
        </>}

        {/* Final counsel */}
        {r(12) && data.finalSuggestion && <>
          <div style={{ textAlign: 'center', margin: '30px 0 18px' }}>
            <Orn my={8} />
            <div style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 3, color: G, textTransform: 'uppercase', margin: '10px 0' }}>✦  Counsel of the Parliament  ✦</div>
            <Orn my={8} />
          </div>
          <div style={{ background: 'linear-gradient(135deg,#100F08,#161308)', border: `1px solid ${G}88`, padding: '34px 34px', animation: 'glow 4s ease infinite' }}>
            <p style={{ fontSize: 'clamp(17px,2.5vw,21px)', lineHeight: 2, color: W, fontWeight: 300, fontStyle: 'italic', textAlign: 'center', marginBottom: 22 }}>{data.finalSuggestion}</p>
            <Orn my={14} />
            <p style={{ fontSize: 12, color: `${G}77`, fontStyle: 'italic', textAlign: 'center', letterSpacing: .5 }}>⚠ {data.disclaimer || 'This is simulated wisdom. You must make your own decision.'}</p>
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button className="gold-btn" style={{ fontSize: 11, padding: '13px 32px' }} onClick={onReset}>
              Bring a New Question
            </button>
          </div>
        </>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROMPT BUILDER
═══════════════════════════════════════════════════════ */
function buildPrompt(q, speaker, weights) {
  const pb = PARTY_IDS.map(id => {
    const p = PARTIES[id];
    const wt = Math.round((weights[id] || 0) * 100);
    return `${p.name} (${id}) — ${wt}% weight\nMembers: ${p.members.join(', ')}`;
  }).join('\n\n');

  return `You are the Mind-Parliament simulation engine — a timeless council of history's greatest minds.

PARLIAMENT SPEAKER (presides over this session): ${speaker}
QUESTION BEFORE THE PARLIAMENT: "${q}"

FACTIONS AND THEIR CURRENT WEIGHTS:
${pb}

Respond ONLY in raw valid JSON (no markdown, no fences, no preamble, no postamble). Use EXACTLY this schema:
{
  "speakerOpening": "2-3 sentences in ${speaker}'s authentic documented rhetorical style opening the session",
  "partyLeaders": {
    "RP":  {"name": "exact name from RP member list",  "reason": "1 sentence why this figure leads for this question"},
    "SP":  {"name": "...", "reason": "..."},
    "GIP": {"name": "...", "reason": "..."},
    "ETP": {"name": "...", "reason": "..."},
    "CSP": {"name": "...", "reason": "..."},
    "ISP": {"name": "...", "reason": "..."},
    "RnA": {"name": "...", "reason": "..."},
    "AnS": {"name": "...", "reason": "..."},
    "PAE": {"name": "...", "reason": "..."},
    "SSP": {"name": "...", "reason": "..."},
    "PEX": {"name": "...", "reason": "..."},
    "EIP": {"name": "...", "reason": "..."},
    "LPP": {"name": "...", "reason": "..."},
    "PEP": {"name": "...", "reason": "..."},
    "ANC": {"name": "...", "reason": "..."}
  },
  "arguments": [
    {"party": "RP", "leader": "exact name", "position": "support|challenge|nuanced", "speech": "5-6 sentences in the figure's authentic voice drawing on their real documented works and known philosophy"},
    (6 total — select the 6 most relevant parties by weight and topic relevance)
  ],
  "opposition": {
    "party": "id of strongest opposing party",
    "leader": "exact name from that party",
    "speech": "4-5 sentences of principled opposition in their authentic documented voice"
  },
  "rebuttals": [
    {"party": "id", "leader": "exact name", "speech": "2-3 sentences"},
    {"party": "id", "leader": "exact name", "speech": "2-3 sentences"}
  ],
  "vote": {
    "result": "1 sentence describing the vote outcome",
    "breakdown": {
      "RP":"for|against|abstain","SP":"for|against|abstain","GIP":"for|against|abstain",
      "ETP":"for|against|abstain","CSP":"for|against|abstain","ISP":"for|against|abstain",
      "RnA":"for|against|abstain","AnS":"for|against|abstain","PAE":"for|against|abstain",
      "SSP":"for|against|abstain","PEX":"for|against|abstain","EIP":"for|against|abstain",
      "LPP":"for|against|abstain","PEP":"for|against|abstain","ANC":"for|against|abstain"
    }
  },
  "finalSuggestion": "4-6 sentences of synthesized wisdom weighted by party influence. Acknowledge the opposition's strongest point. No false certainty. Address the questioner directly.",
  "disclaimer": "This is the counsel of simulated historical minds. You alone must make your own decision."
}

CRITICAL RULES:
- Use ONLY names that appear in the party member lists above
- Speak in each figure's authentic voice using their real documented philosophy and primary sources
- NEVER suggest violence, self-harm, manipulation, bullying, or force of any kind
- Always include the opposition — the parliament always hears dissent
- The arguments array must contain exactly 6 speeches
- Heavier-weighted parties should have more influence in the finalSuggestion`;
}

/* ═══════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════ */
export default function App() {
  const [appState, saveState, loaded] = useStorage();
  const [screen, setScreen] = useState('parties');
  const [sidebar, setSidebar] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [sessionData, setSessionData] = useState(null);
  const [sessionQ, setSessionQ] = useState('');
  const [sessionSpeaker, setSessionSpeaker] = useState('');
  const [sessionWeights, setSessionWeights] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Scroll to top on screen change
  useEffect(() => { window.scrollTo(0, 0); }, [screen]);

  if (!loaded) return (
    <div style={{ minHeight: '100vh', background: BG, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 40, height: 40, border: `1px solid ${G}`, borderTop: `1px solid ${G}AA`, borderRadius: '50%', animation: 'spin 1.5s linear infinite' }} />
    </div>
  );

  const premium = appState.premium;
  const promptInfo = getPromptInfo(appState, premium);
  const headName = appState.headOfParliament?.name;
  const speaker = headName || 'Cicero';

  async function handleConvene(q, weights) {
    if (!q.trim()) return;
    setLoading(true); setError(''); setSessionQ(q); setSessionSpeaker(speaker); setSessionWeights(weights);
    setScreen('loading');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [{ role: 'user', content: buildPrompt(q, speaker, weights) }],
        }),
      });
      const raw = await res.json();
      const text = (raw.content || []).map(b => b.text || '').join('');
      const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
      const parsed = JSON.parse(cleaned);
      setSessionData(parsed);

      const m = curMonth();
      const newUsed = (appState.promptMonth === m ? (appState.promptsUsed || 0) : 0) + 1;
      const newSessions = [...(appState.sessions || []), { date: new Date().toISOString(), question: q, result: parsed.vote?.result || '' }].slice(-20);
      await saveState({ ...appState, promptsUsed: newUsed, promptMonth: m, sessions: newSessions });
      setScreen('session');
    } catch (e) {
      setError('The parliament could not convene. Please check your connection and try again.');
      setScreen('setup');
    } finally {
      setLoading(false);
    }
  }

  function handleSubscribe() { saveState({ ...appState, premium: true }); setShowPremium(false); }
  function handleSetHead(h) { saveState({ ...appState, headOfParliament: h }); setScreen('parties'); }

  const tabs = [
    { s: 'parties', l: 'Parties', i: '⚔' },
    { s: 'head',    l: 'Head of Parliament', i: '👑' },
    { s: 'setup',   l: 'New Session', i: '✦' },
  ];

  return (
    <>
      <style>{STYLES}</style>

      <div style={{ minHeight: '100vh', background: BG, color: W }}>

        {/* ── TOP BAR ─────────────────────────────────────────── */}
        <div style={{ position: 'sticky', top: 0, zIndex: 50, background: `${C1}F0`, borderBottom: `1px solid ${G}22`, padding: '13px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setSidebar(true)}
              style={{ background: 'none', border: `1px solid ${G}33`, color: G, cursor: 'pointer', padding: '7px 11px', fontSize: 16, lineHeight: 1 }}>
              ☰
            </button>
            <div>
              <div style={{ fontFamily: "'Cinzel',serif", fontSize: 8, letterSpacing: 4, color: `${G}66`, textTransform: 'uppercase' }}>Beta</div>
              <div style={{ fontFamily: "'Cinzel',serif", fontSize: 14, fontWeight: 700, color: W, letterSpacing: 1 }}>Mind-Parliament</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {headName && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px', border: `1px solid ${G}22` }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', overflow: 'hidden', border: `1px solid ${G}44` }}>
                  <Portrait name={headName} size={24} />
                </div>
                <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 1, color: `${G}88`, textTransform: 'uppercase' }}>{headName}</span>
              </div>
            )}
            {premium
              ? <div style={{ padding: '5px 12px', border: `1px solid ${G}`, fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, color: G, textTransform: 'uppercase' }}>✦ Premium</div>
              : <button className="gold-btn-sm" style={{ padding: '6px 14px' }} onClick={() => setShowPremium(true)}>Upgrade</button>
            }
          </div>
        </div>

        {/* ── TAB BAR ─────────────────────────────────────────── */}
        <div style={{ borderBottom: `1px solid ${G}18`, padding: '0 22px', display: 'flex', overflowX: 'auto', background: C2 }}>
          {tabs.map(({ s, l, i }) => (
            <button key={s} className="tab-btn"
              onClick={() => setScreen(s)}
              style={{ padding: '12px 18px', background: 'none', border: 'none', borderBottom: `2px solid ${screen === s ? G : 'transparent'}`, color: screen === s ? G : `${W}44`, fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 11 }}>{i}</span>{l}
            </button>
          ))}
          {(screen === 'session' || screen === 'loading') && (
            <button style={{ padding: '12px 18px', background: 'none', border: 'none', borderBottom: `2px solid ${G}`, color: G, fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', cursor: 'default', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>◉</span>{screen === 'loading' ? 'Convening…' : 'Session'}
            </button>
          )}
        </div>

        {/* ── CONTENT ─────────────────────────────────────────── */}
        <div>
          {screen === 'parties' && (
            <PartiesScreen onChooseHead={() => setScreen('head')} onNewSession={() => setScreen('setup')} />
          )}
          {screen === 'head' && (
            <HeadScreen
              storedState={appState.headOfParliament}
              onSet={handleSetHead}
              premium={premium}
              onPremium={() => setShowPremium(true)}
              onBack={() => setScreen('parties')}
            />
          )}
          {screen === 'setup' && (
            <SetupScreen
              headOfParliament={headName}
              promptInfo={promptInfo}
              onConvene={handleConvene}
              loading={loading}
              error={error}
              onPremium={() => setShowPremium(true)}
            />
          )}
          {screen === 'loading' && <LoadingScreen question={sessionQ} />}
          {screen === 'session' && sessionData && (
            <SessionScreen
              data={sessionData}
              question={sessionQ}
              speaker={sessionSpeaker}
              weights={sessionWeights}
              onReset={() => setScreen('setup')}
            />
          )}
        </div>
      </div>

      {/* ── OVERLAYS ────────────────────────────────────────── */}
      <Sidebar
        open={sidebar}
        onClose={() => setSidebar(false)}
        sessions={appState.sessions || []}
        screen={screen}
        setScreen={(s) => { setScreen(s); setSidebar(false); }}
      />
      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} onSubscribe={handleSubscribe} />}
    </>
  );
}
