const WINNERS_DATA = [
    {
        "constituency": "MANJESHWAR",
        "winner": "A K M ASHRAF",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "KASARAGOD",
        "winner": "N A NELLIKKUNNU",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "UDMA",
        "winner": "C H KUNHAMBU",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KANHANGAD",
        "winner": "E CHANDRASHEKARAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "TRIKARIPUR",
        "winner": "M RAJAGOPALAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PAYYANNUR",
        "winner": "T I MADHUSOODANAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KALLIASSERI",
        "winner": "M VIJIN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "TALIPARAMBA",
        "winner": "M V GOVINDAN MASTER",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "IRIKKUR",
        "winner": "ADV. SAJEEV JOSEPH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "AZHIKODE",
        "winner": "K V SUMESH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KANNUR",
        "winner": "RAMACHANDRAN KADANNAPPALLI",
        "party": "C(S)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "DHARMADAM",
        "winner": "PINARAYI VIJAYAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THALASSERY",
        "winner": "ADV. A. N. SHAMSEER",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KUTHUPARAMBA",
        "winner": "K.P. MOHANAN",
        "party": "LJD",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TRACTOR CHALATA KISAN"
    },
    {
        "constituency": "MATTANNUR",
        "winner": "K K SHAILAJA TEACHER",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PERAVOOR",
        "winner": "ADV. SUNNY JOSEPH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "MANANTHAVADY",
        "winner": "O.R.KELU",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "SULTHANBATHERY",
        "winner": "I.C BALAKRISHNAN",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KALPETTA",
        "winner": "ADV.T SIDDIQU",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "VADAKARA",
        "winner": "K.K.REMA",
        "party": "RMPOI",
        "alliance": "UDF",
        "sex": "F",
        "symbol": "FOOTBALL"
    },
    {
        "constituency": "KUTTIADI",
        "winner": "K P KUNHAMMED KUTTI MASTER",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "NADAPURAM",
        "winner": "E. K. VIJAYAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "QUILANDY",
        "winner": "KANATHIL JAMEELA",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PERAMBRA",
        "winner": "T.P. RAMAKRISHNAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "BALUSSERI",
        "winner": "ADV. K.M. SACHINDEV",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ELATHUR",
        "winner": "A .K SASEENDRAN",
        "party": "NCP",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "CLOCK"
    },
    {
        "constituency": "KOZHIKODE NORTH",
        "winner": "THOTTATHIL RAVINDRAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KOZHIKODE SOUTH",
        "winner": "AHAMMAD DEVARKOVIL",
        "party": "INL",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "GLASS TUMBLER"
    },
    {
        "constituency": "BEYPORE",
        "winner": "ADV. P. A MOHAMED RIYAS",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KUNNAMANGALAM",
        "winner": "ADV. P. T. A RAHIM",
        "party": "IND",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "GLASS TUMBLER"
    },
    {
        "constituency": "KODUVALLY",
        "winner": "DR. M.K MUNEER",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "THIRUVAMBADY",
        "winner": "LINTO JOSEPH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KONDOTTY",
        "winner": "T V IBRAHIM",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "ERANAD",
        "winner": "P.K. BASHEER",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "NILAMBUR",
        "winner": "P.V. ANVAR",
        "party": "IND",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "WANDOOR",
        "winner": "A P ANILKUMAR",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "MANJERI",
        "winner": "ADV. U.A. LATHEEF",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "PERINTHALMANNA",
        "winner": "NAJEEB KANTHAPURAM",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "MANKADA",
        "winner": "MANJALAMKUZHI ALI",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "MALAPPURAM",
        "winner": "P. UBAIDULLA",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "VENGARA",
        "winner": "P.K KUNJHALIKUTTY",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "VALLIKKUNNU",
        "winner": "ABDUL HAMEED MASTER",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "TIRURANGADI",
        "winner": "K P A MAJEED",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "TANUR",
        "winner": "V.ABDURAHIMAN",
        "party": "NSC",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "CUP & SAUCER"
    },
    {
        "constituency": "TIRUR",
        "winner": "KURUKKOLI MOIDEEN",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "KOTTAKKAL",
        "winner": "PROF. ABID HUSSAIN THANGAL",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "THAVANUR",
        "winner": "DR.K.T.JALEEL",
        "party": "IND",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "PONNANI",
        "winner": "P NANDAKUMAR",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THRITHALA",
        "winner": "M. B RAJESH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PATTAMBI",
        "winner": "MUHAMMED MUHASSIN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "SHORNUR",
        "winner": "P. MAMMIKUTTY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "OTTAPALAM",
        "winner": "ADV. K. PREMKUMAR",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KONGAD",
        "winner": "SANTHAKUMARI K",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "MANNARKAD",
        "winner": "ADVOCATE. N. SAMSUDHEEN",
        "party": "IUML",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "LADDER"
    },
    {
        "constituency": "MALAMPUZHA",
        "winner": "A. PRABHAKARAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PALAKKAD",
        "winner": "SHAFI PARAMBIL",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "TARUR",
        "winner": "P.P.SUMOD",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHITTUR",
        "winner": "K. KRISHNANKUTTY",
        "party": "JD(S)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "A LADY FARMER CARRYING PADDY ON"
    },
    {
        "constituency": "NENMARA",
        "winner": "K. BABU",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ALATHUR",
        "winner": "K.D.PRASENAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHELAKKARA",
        "winner": "K RADHAKRISHNAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KUNNAMKULAM",
        "winner": "A.C.MOIDEEN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "GURUVAYOOR",
        "winner": "N.K.AKBAR",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "MANALUR",
        "winner": "MURALI PERUNELLY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "WADAKKANCHERY",
        "winner": "XAVIER CHITTILAPPILLY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "OLLUR",
        "winner": "K RAJAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "THRISSUR",
        "winner": "P BALACHANDRAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "NATTIKA",
        "winner": "C C MUKUNDHAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "KAIPAMANGALAM",
        "winner": "E T TAISON MASTER",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "IRINJALAKKUDA",
        "winner": "PROF. R BINDU",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PUTHUKKAD",
        "winner": "K.K. RAMACHANDRAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHALAKKUDY",
        "winner": "SANEESHKUMAR JOSEPH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KODUNGALLUR",
        "winner": "ADV. V. R. SUNILKUMAR",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "PERUMBAVOOR",
        "winner": "ADV ELDOSE P KUNNAPILLIL",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "ANGAMALY",
        "winner": "ROJI M JOHN",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "ALUVA",
        "winner": "ANWAR SADATH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KALAMASSERY",
        "winner": "P. RAJEEVE",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PARAVUR",
        "winner": "V.D. SATHEESAN",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "VYPEN",
        "winner": "K.N. UNNIKRISHNAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KOCHI",
        "winner": "K.J. MAXY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THRIPUNITHURA",
        "winner": "K. BABU",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "ERANAKULAM",
        "winner": "T. J. VINOD",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "THRIKKAKARA",
        "winner": "ADV.P.T.THOMAS",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KUNNATHUNAD",
        "winner": "ADV. P.V.SREENIJIN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PIRAVOM",
        "winner": "ANOOP JACOB",
        "party": "KEC(J)",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "MUVATTUPUZHA",
        "winner": "DR. MATHEW KUZHALNADAN",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KOTHAMANGALAM",
        "winner": "ANTONY JOHN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "DEVIKULAM",
        "winner": "ADV. A. RAJA",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "UDUMBANCHOLA",
        "winner": "M. M. MANI",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THODUPUZHA",
        "winner": "P J JOSEPH",
        "party": "KEC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "TRACTOR CHALATA KISAN"
    },
    {
        "constituency": "IDUKKI",
        "winner": "ROSHY AUGUSTINE",
        "party": "KEC(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TWO LEAVES"
    },
    {
        "constituency": "PEERUMADE",
        "winner": "VAZHOOR SOMAN",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "PALA",
        "winner": "MANI C KAPPEN",
        "party": "IND",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "TRACTOR CHALATA KISAN"
    },
    {
        "constituency": "KADUTHURUTHY",
        "winner": "ADV. MONS JOSEPH",
        "party": "KEC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "TRACTOR CHALATA KISAN"
    },
    {
        "constituency": "VAIKOM",
        "winner": "C.K ASHA",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "ETTUMANOOR",
        "winner": "V N VASAVAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KOTTAYAM",
        "winner": "THIRUVANCHOOR RADHAKRISHNAN",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "PUTHUPPALLY",
        "winner": "OOMMEN CHANDY",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "CHANGANASSERY",
        "winner": "ADV. JOB MAICHIL",
        "party": "KEC(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TWO LEAVES"
    },
    {
        "constituency": "KANJIRAPPALLY",
        "winner": "DR.N.JAYARAJ",
        "party": "KEC(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TWO LEAVES"
    },
    {
        "constituency": "POONJAR",
        "winner": "ADV. SEBASTIAN KULATHUNKAL",
        "party": "KEC(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TWO LEAVES"
    },
    {
        "constituency": "AROOR",
        "winner": "DALEEMA",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHERTHALA",
        "winner": "P PRASAD",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "ALAPPUZHA",
        "winner": "P.P CHITHARANJAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "AMBALAPUZHA",
        "winner": "H.SALAM",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KUTTANAD",
        "winner": "THOMAS K THOMAS",
        "party": "NCP",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "CLOCK"
    },
    {
        "constituency": "HARIPAD",
        "winner": "RAMESH CHENNITHALA",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KAYAMKULAM",
        "winner": "ADV. U. PRATHIBHA",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "MAVELIKARA",
        "winner": "M S ARUN KUMAR",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHENGANNUR",
        "winner": "SAJI CHERIAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THIRUVALLA",
        "winner": "ADV. MATHEW T THOMAS",
        "party": "JD(S)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "A LADY FARMER CARRYING PADDY ON"
    },
    {
        "constituency": "RANNI",
        "winner": "ADV. PRAMOD NARAYAN",
        "party": "KEC(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TWO LEAVES"
    },
    {
        "constituency": "ARANMULA",
        "winner": "VEENA GEORGE",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KONNI",
        "winner": "ADV. K.U JENISH KUMAR",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ADOOR",
        "winner": "CHITTAYAM GOPAKUMAR",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "KARUNAGAPPALLY",
        "winner": "C. R MAHESH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "CHAVARA",
        "winner": "DR.SUJITH VIJAYANPILLAI",
        "party": "IND",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "TELEPHONE"
    },
    {
        "constituency": "KUNNATHUR",
        "winner": "KOVOOR KUNJUMON",
        "party": "IND",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "BATTERY TORCH"
    },
    {
        "constituency": "KOTTARAKKARA",
        "winner": "K N BALAGOPAL",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PATHANAPURAM",
        "winner": "K.B. GANESH KUMAR",
        "party": "KEC(B)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "PUNALUR",
        "winner": "P S SUPAL",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "CHADAYAMANGALAM",
        "winner": "J.CHINCHURANI",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "KUNDARA",
        "winner": "P.C.VISHNUNADH",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "KOLLAM",
        "winner": "M MUKESH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ERAVIPURAM",
        "winner": "M. NOUSHAD",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHATHANNUR",
        "winner": "G.S. JAYALAL",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "VARKALA",
        "winner": "ADV. V JOY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ATTINGAL",
        "winner": "O S AMBIKA",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "F",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "CHIRAYINKEEZHU",
        "winner": "V. SASI",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "NEDUMANGAD",
        "winner": "ADV. G. R. ANIL",
        "party": "CPI",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "EARS OF CORN AND SICKLE"
    },
    {
        "constituency": "VAMANAPURAM",
        "winner": "ADV. D. K. MURALI",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KAZHAKKOOTTAM",
        "winner": "KADAKAMPALLY SURENDRAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "VATTIYOORKAVU",
        "winner": "ADV.V.K.PRASANTH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "THIRUVANANTHAPURAM",
        "winner": "ADV.ANTONY RAJU",
        "party": "JKC",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "AUTO- RICKSHAW"
    },
    {
        "constituency": "NEMOM",
        "winner": "V.SIVANKUTTY",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "ARUVIKKARA",
        "winner": "ADV. G. STEEPHEN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "PARASSALA",
        "winner": "C.K.HAREENDRAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KATTAKKADA",
        "winner": "ADV I B SATHEESH",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    },
    {
        "constituency": "KOVALAM",
        "winner": "ADV. M. VINCENT",
        "party": "INC",
        "alliance": "UDF",
        "sex": "M",
        "symbol": "HAND"
    },
    {
        "constituency": "NEYYATTINKARA",
        "winner": "K. ANSALAN",
        "party": "CPI(M)",
        "alliance": "LDF",
        "sex": "M",
        "symbol": "HAMMER, SICKLE AND STAR"
    }
];