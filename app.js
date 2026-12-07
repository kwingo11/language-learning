/*
  이야길 Korean Graded Reader
  This version is fully static: no database or API is required.

  To add stories:
  1. Add an object to the stories array.
  2. Use [[Korean word|English meaning|optional usage note]] to make
     a clickable glossary word in a paragraph.
*/

const levelNames = {
  beginner: "Beginner",
  elementary: "Elementary",
  intermediate: "Intermediate",
  "high-intermediate": "High Intermediate"
};

const genreNames = {
  folktale: "Korean Folktale",
  drama: "K-drama Style"
};

const stories = [
  {
    id: "sun-moon-beginner",
    genre: "folktale",
    level: "beginner",
    icon: "🌙",
    color: "#dce7ff",
    titleKo: "해와 달이 된 오누이",
    titleEn: "The Brother and Sister Who Became the Sun and Moon",
    description: "A gentle, simplified folktale about two children and a tiger.",
    text: [
      "옛날에 [[오누이|brother and sister|A pair of siblings]]가 살았어요. 오누이는 엄마와 함께 작은 집에 살았어요.",
      "어느 날, 엄마는 떡을 팔러 갔어요. 산에서 큰 [[호랑이|tiger]]가 엄마를 만났어요.",
      "호랑이는 엄마의 옷을 입고 집에 왔어요. 오누이는 창문으로 호랑이의 큰 손을 봤어요.",
      "오누이는 무서웠어요. 그래서 하늘에 있는 줄을 잡고 올라갔어요.",
      "하늘은 착한 오누이를 도와줬어요. 오빠는 해가 되고, 여동생은 달이 되었어요."
    ],
    translation: [
      "Long ago, a brother and sister lived together. They lived in a small house with their mother.",
      "One day, their mother went out to sell rice cakes. In the mountains, a large tiger met her.",
      "The tiger wore the mother’s clothes and came to the house. The children saw the tiger’s large hand through the window.",
      "They were frightened. So they held a rope from the sky and climbed up.",
      "The sky helped the kind siblings. The brother became the sun, and the younger sister became the moon."
    ],
    vocabulary: [
      { word: "오누이", meaning: "brother and sister; siblings", note: "A traditional word often used in folktales." },
      { word: "호랑이", meaning: "tiger", note: "Tigers appear often in Korean folktales." },
      { word: "무섭다", meaning: "to be scary; to be afraid", note: "무서웠어요 = was scary / was afraid." },
      { word: "도와주다", meaning: "to help", note: "도와줬어요 is a common past-tense form." }
    ],
    questions: [
      {
        question: "오누이는 누구와 함께 살았어요?",
        options: ["할머니", "엄마", "호랑이"],
        answer: 1
      },
      {
        question: "호랑이는 무엇을 입었어요?",
        options: ["엄마의 옷", "학교 옷", "왕의 옷"],
        answer: 0
      },
      {
        question: "마지막에 오빠는 무엇이 되었어요?",
        options: ["달", "별", "해"],
        answer: 2
      }
    ]
  },

  {
    id: "heungbu-nolbu-elementary",
    genre: "folktale",
    level: "elementary",
    icon: "🐦",
    color: "#ffebc5",
    titleKo: "흥부와 놀부",
    titleEn: "Heungbu and Nolbu",
    description: "A classic tale about generosity, greed, and a swallow.",
    text: [
      "흥부와 놀부는 형제였어요. 형 놀부는 [[부자|rich|A person with a lot of money]]였지만 욕심이 많았어요. 동생 흥부는 가난했지만 마음이 따뜻했어요.",
      "어느 봄날, 흥부는 다리가 다친 [[제비|swallow|A small migratory bird]]를 발견했어요. 흥부는 제비의 다리를 정성껏 치료해 주었어요.",
      "다음 해 봄, 제비가 박씨 하나를 가져왔어요. 흥부가 박씨를 심자 큰 박이 열렸어요.",
      "박을 자르자 쌀, 돈, 그리고 좋은 사람들이 나왔어요. 흥부의 가족은 더 이상 가난하지 않았어요.",
      "놀부는 그 이야기를 듣고 똑같이 하려고 했어요. 하지만 놀부는 제비에게 친절하지 않았어요. 놀부의 박에서는 문제와 벌이 나왔어요."
    ],
    translation: [
      "Heungbu and Nolbu were brothers. The older brother Nolbu was rich but greedy. The younger brother Heungbu was poor but warm-hearted.",
      "One spring day, Heungbu found a swallow with an injured leg. He carefully treated the swallow’s leg.",
      "The following spring, the swallow brought one gourd seed. When Heungbu planted it, a large gourd grew.",
      "When he cut open the gourd, rice, money, and good people came out. Heungbu’s family was no longer poor.",
      "Nolbu heard the story and tried to do the same thing. But Nolbu was not kind to the swallow. Problems and punishment came out of Nolbu’s gourd."
    ],
    vocabulary: [
      { word: "부자", meaning: "a rich person", note: "부자이다 = to be wealthy." },
      { word: "욕심", meaning: "greed; desire for more", note: "욕심이 많다 = to be greedy." },
      { word: "제비", meaning: "swallow (bird)", note: "Not to be confused with 제비 = “my expense” in slang contexts." },
      { word: "치료하다", meaning: "to treat; to provide medical care", note: "치료해 주다 = treat/help someone recover." },
      { word: "정성껏", meaning: "with sincere care", note: "Often used for effort made with care." }
    ],
    questions: [
      {
        question: "흥부는 왜 제비를 도와줬어요?",
        options: ["제비가 다쳤기 때문에", "제비가 돈을 줬기 때문에", "놀부가 부탁했기 때문에"],
        answer: 0
      },
      {
        question: "흥부의 박에서는 무엇이 나왔어요?",
        options: ["문제와 벌", "쌀과 돈", "호랑이"],
        answer: 1
      },
      {
        question: "이 이야기의 중요한 주제는 무엇이에요?",
        options: ["친절과 욕심의 차이", "학교생활", "여행 계획"],
        answer: 0
      }
    ]
  },

  {
    id: "cafe-rain-elementary",
    genre: "drama",
    level: "elementary",
    icon: "☕",
    color: "#f5dce2",
    titleKo: "비 오는 날의 카페",
    titleEn: "The Café on a Rainy Day",
    description: "A missed umbrella, a quiet café, and an unexpected meeting.",
    text: [
      "지민은 퇴근 후에 카페에 갔어요. 밖에는 비가 많이 왔어요. 지민은 [[우산|umbrella]]이 없어서 카페 안에서 비가 그치기를 기다렸어요.",
      "그때 한 남자가 카페에 들어왔어요. 그는 젖은 우산을 접으면서 지민을 봤어요.",
      "“혹시 이 우산 주인 아니에요?” 남자가 물었어요. 지민은 놀랐어요. 그 우산은 지난주에 버스에서 잃어버린 우산이었어요.",
      "남자는 지민에게 우산을 건네줬어요. 그리고 말했어요. “저는 매주 이 카페에 와요. 다음 주에도 올 거예요.”",
      "비는 아직 내리고 있었어요. 하지만 지민은 이상하게 따뜻한 기분이 들었어요."
    ],
    translation: [
      "After work, Jimin went to a café. It was raining heavily outside. Because she did not have an umbrella, she waited inside for the rain to stop.",
      "Then a man entered the café. As he folded his wet umbrella, he saw Jimin.",
      "“Are you perhaps the owner of this umbrella?” the man asked. Jimin was surprised. It was the umbrella she had lost on the bus last week.",
      "The man handed her the umbrella. Then he said, “I come to this café every week. I will come next week too.”",
      "It was still raining. But Jimin felt strangely warm."
    ],
    vocabulary: [
      { word: "퇴근", meaning: "leaving work; getting off work", note: "퇴근 후에 = after work." },
      { word: "우산", meaning: "umbrella", note: "" },
      { word: "그치다", meaning: "to stop (rain, snow, wind)", note: "비가 그치다 = the rain stops." },
      { word: "잃어버리다", meaning: "to lose; misplace", note: "잃어버린 우산 = the umbrella [I] lost." },
      { word: "건네주다", meaning: "to hand/give something to someone", note: "우산을 건네줬어요 = handed over the umbrella." }
    ],
    questions: [
      {
        question: "지민은 왜 카페에서 기다렸어요?",
        options: ["친구를 만나려고", "비가 그치기를 기다리려고", "일하려고"],
        answer: 1
      },
      {
        question: "지민은 우산을 어디에서 잃어버렸어요?",
        options: ["카페", "회사", "버스"],
        answer: 2
      },
      {
        question: "남자는 다음 주에 무엇을 한다고 했어요?",
        options: ["이 카페에 온다", "여행을 간다", "새 우산을 산다"],
        answer: 0
      }
    ]
  },

  {
    id: "rabbit-turtle-intermediate",
    genre: "folktale",
    level: "intermediate",
    icon: "🐢",
    color: "#d9efdf",
    titleKo: "토끼와 자라",
    titleEn: "The Rabbit and the Turtle",
    description: "A clever rabbit must escape the Dragon King’s unusual request.",
    text: [
      "옛날 바다에는 병이 든 용왕이 살고 있었어요. 용왕의 병을 고치려면 토끼의 간이 필요하다고 했어요.",
      "용왕은 자라에게 뭍으로 가서 토끼를 데려오라고 명령했어요. 자라는 토끼를 만나 바닷속 궁전을 구경시켜 주겠다고 [[설득하다|persuade|To convince someone through reasons or words]]했어요.",
      "토끼는 자라의 등에 올라타 바다로 갔어요. 궁전에 도착한 뒤에야 용왕이 자신의 간을 원한다는 사실을 알게 되었어요.",
      "토끼는 침착하게 말했어요. “제 간은 너무 무거워서 산에 두고 왔습니다. 다시 가면 가져오겠습니다.”",
      "자라는 토끼를 다시 뭍으로 데려다주었어요. 토끼는 땅에 도착하자마자 숲으로 달아났고, 다시는 바다를 믿지 않았어요."
    ],
    translation: [
      "Long ago, a sick Dragon King lived in the sea. People said that he needed a rabbit’s liver to cure his illness.",
      "The Dragon King ordered a turtle to go to land and bring back a rabbit. The turtle met a rabbit and persuaded it by saying he would show it the underwater palace.",
      "The rabbit rode on the turtle’s back and went to the sea. Only after arriving at the palace did it learn that the Dragon King wanted its liver.",
      "The rabbit calmly said, “My liver is too heavy, so I left it on the mountain. If we go back, I will bring it.”",
      "The turtle brought the rabbit back to land. As soon as it arrived, the rabbit ran into the forest and never trusted the sea again."
    ],
    vocabulary: [
      { word: "용왕", meaning: "Dragon King", note: "A mythical ruler of the sea in Korean folklore." },
      { word: "고치다", meaning: "to cure; fix", note: "병을 고치다 = cure an illness." },
      { word: "설득하다", meaning: "to persuade", note: "A formal verb, common in news and writing." },
      { word: "침착하게", meaning: "calmly", note: "침착하다 = to be calm." },
      { word: "달아나다", meaning: "to run away; escape", note: "숲으로 달아나다 = flee into the forest." }
    ],
    questions: [
      {
        question: "용왕은 왜 토끼를 찾았어요?",
        options: ["토끼와 친구가 되고 싶어서", "병을 고치고 싶어서", "토끼에게 선물을 주려고"],
        answer: 1
      },
      {
        question: "토끼는 어떻게 위기를 피했어요?",
        options: ["간을 산에 두고 왔다고 거짓말했어요", "용왕과 싸웠어요", "헤엄쳐서 도망갔어요"],
        answer: 0
      },
      {
        question: "이 이야기에서 토끼의 성격으로 가장 알맞은 것은 무엇이에요?",
        options: ["침착하고 영리하다", "게으르고 조용하다", "슬프고 약하다"],
        answer: 0
      }
    ]
  },

  {
    id: "audition-intermediate",
    genre: "drama",
    level: "intermediate",
    icon: "🎬",
    color: "#eadcf6",
    titleKo: "마지막 오디션",
    titleEn: "The Final Audition",
    description: "Two former friends unexpectedly meet at an important audition.",
    text: [
      "서연은 오디션장 앞에서 대본을 꼭 쥐고 있었어요. 이 역할을 위해 석 달 동안 연습했지만, 막상 자신의 차례가 가까워지자 목소리가 떨렸어요.",
      "그때 복도 끝에서 익숙한 사람이 걸어왔어요. 고등학교 때 가장 친했던 친구 민재였어요. 두 사람은 작은 오해 때문에 몇 년 동안 연락하지 않았어요.",
      "민재도 같은 역할을 위해 오디션을 보러 왔다는 사실을 알고, 서연은 복잡한 마음이 들었어요. 경쟁해야 한다는 생각보다, 아무 말 없이 멀어진 시간이 더 아쉬웠어요.",
      "민재는 잠시 망설이다가 먼저 인사했어요. “네 연기, 예전부터 정말 좋아했어. 오늘 잘할 거야.”",
      "서연은 깊게 숨을 쉬고 오디션장으로 들어갔어요. 결과는 아직 모르지만, 적어도 한 가지는 분명했어요. 자신은 더 이상 과거의 오해에 [[매달리다|cling to; remain emotionally attached|Often used for holding onto an idea, relationship, or past event]] 싶지 않았어요."
    ],
    translation: [
      "Seoyeon held her script tightly in front of the audition room. She had practiced for three months for this role, but as her turn approached, her voice began to shake.",
      "Then someone familiar walked from the end of the hallway. It was Minjae, her closest friend in high school. The two had not been in contact for years because of a small misunderstanding.",
      "When Seoyeon learned that Minjae had also come to audition for the same role, she felt conflicted. More than the thought of competing, she regretted the time that had passed with no communication between them.",
      "After hesitating briefly, Minjae greeted her first. “I’ve really liked your acting since long ago. You’ll do well today.”",
      "Seoyeon took a deep breath and entered the audition room. She still did not know the result, but at least one thing was clear: she no longer wanted to cling to a misunderstanding from the past."
    ],
    vocabulary: [
      { word: "대본", meaning: "script; screenplay", note: "대본을 외우다 = memorize a script." },
      { word: "막상", meaning: "when it actually comes down to it", note: "Often contrasts expectation and reality." },
      { word: "오해", meaning: "misunderstanding", note: "오해 때문에 = because of a misunderstanding." },
      { word: "망설이다", meaning: "to hesitate", note: "망설이다가 = after/before hesitating." },
      { word: "매달리다", meaning: "to cling to; hold on to", note: "Can be physical or emotional." }
    ],
    questions: [
      {
        question: "서연과 민재가 연락하지 않은 이유는 무엇이에요?",
        options: ["서로 다른 나라에 살아서", "작은 오해 때문에", "민재가 배우가 되어서"],
        answer: 1
      },
      {
        question: "서연은 민재를 보고 어떤 마음이 들었어요?",
        options: ["경쟁보다 멀어진 시간이 아쉬웠어요", "바로 화를 냈어요", "그를 알아보지 못했어요"],
        answer: 0
      },
      {
        question: "마지막 문장에서 알 수 있는 서연의 변화는 무엇이에요?",
        options: ["오디션을 포기한다", "과거의 오해를 놓아주려 한다", "민재를 이기기만 원한다"],
        answer: 1
      }
    ]
  },

  {
    id: "simcheong-high-intermediate",
    genre: "folktale",
    level: "high-intermediate",
    icon: "🌊",
    color: "#d5ebf5",
    titleKo: "심청전",
    titleEn: "The Tale of Sim Cheong",
    description: "A high-intermediate adaptation of a beloved story about devotion and sacrifice.",
    text: [
      "심청은 앞을 보지 못하는 아버지 심 봉사와 단둘이 살았어요. 형편은 매우 어려웠지만, 심청은 아버지를 원망하기보다 밝은 모습으로 곁을 지켰어요.",
      "어느 날 심 봉사는 스님에게 공양미 삼백 석을 바치면 눈을 뜰 수 있다는 말을 들었어요. 그는 그 약속을 지킬 방법이 없다는 사실을 알면서도, 절박한 마음에 그러겠다고 대답했어요.",
      "심청은 아버지의 말을 듣고 자신을 바다에 바치려는 상인들에게 찾아갔어요. 그들은 제사에 쓸 사람을 찾고 있었고, 심청은 공양미 삼백 석을 받는 조건으로 그들의 제안을 받아들였어요.",
      "심청의 선택은 단순한 희생으로만 볼 수 없어요. 그녀는 자신의 삶을 스스로 결정하면서도, 아버지에 대한 깊은 사랑과 당시 사회의 가난한 현실을 드러내는 인물이기 때문이에요.",
      "이야기의 끝에서 심청은 연꽃 속에서 다시 태어나 황후가 되고, 마침내 아버지와 재회해 그의 눈을 뜨게 해요. 이 결말은 오랜 고통 뒤에 찾아오는 회복과 희망을 상징해요."
    ],
    translation: [
      "Sim Cheong lived alone with her father, Sim the Blind Man, who could not see. Their circumstances were very difficult, but rather than resenting her father, Sim Cheong stayed by his side with a bright attitude.",
      "One day, Sim learned from a monk that he could regain his sight if he offered three hundred sacks of rice to the Buddha. Although he knew he had no way to keep that promise, he agreed in a moment of desperation.",
      "After hearing her father’s words, Sim Cheong went to merchants who planned to offer a person to the sea. They were looking for someone to use in a ritual, and Sim Cheong accepted their proposal on the condition that they provide three hundred sacks of rice.",
      "Sim Cheong’s choice cannot be seen only as a simple sacrifice. She is a figure who makes a decision about her own life while also revealing both her deep love for her father and the poverty of that society.",
      "At the end of the story, Sim Cheong is reborn inside a lotus flower, becomes an empress, and finally reunites with her father, allowing him to see. This ending symbolizes recovery and hope after prolonged suffering."
    ],
    vocabulary: [
      { word: "형편", meaning: "circumstances; situation, especially financial", note: "형편이 어렵다 = to be in difficult circumstances." },
      { word: "원망하다", meaning: "to resent; blame bitterly", note: "A stronger feeling than simply being disappointed." },
      { word: "절박하다", meaning: "desperate; urgent", note: "절박한 마음 = a desperate feeling." },
      { word: "희생", meaning: "sacrifice", note: "희생하다 = to sacrifice." },
      { word: "재회하다", meaning: "to reunite", note: "Often used in written/formal contexts." },
      { word: "상징하다", meaning: "to symbolize", note: "상징해요 = symbolizes." }
    ],
    questions: [
      {
        question: "심 봉사가 눈을 뜨기 위해 필요하다고 들은 것은 무엇이에요?",
        options: ["공양미 삼백 석", "새 집", "바다 여행"],
        answer: 0
      },
      {
        question: "본문은 심청의 선택을 어떻게 설명해요?",
        options: ["단순히 우연한 사건", "사랑과 당시 사회 현실을 드러내는 선택", "아버지에게 화가 난 결과"],
        answer: 1
      },
      {
        question: "이야기 끝의 재회는 무엇을 상징해요?",
        options: ["새로운 경쟁", "회복과 희망", "더 큰 가난"],
        answer: 1
      }
    ]
  },

  {
    id: "gallery-high-intermediate",
    genre: "drama",
    level: "high-intermediate",
    icon: "🖼️",
    color: "#f4e5ce",
    titleKo: "전시회가 끝난 뒤",
    titleEn: "After the Exhibition",
    description: "An art curator confronts a difficult professional and personal decision.",
    text: [
      "전시회 마지막 날, 큐레이터 유나는 관람객이 모두 떠난 뒤에도 전시장에 남아 있었어요. 몇 달 동안 준비한 프로젝트였지만, 예상보다 적은 관람객 수와 냉담한 평론 때문에 마음이 무거웠어요.",
      "그날 밤, 유나는 해외 미술관에서 온 제안을 다시 읽었어요. 더 큰 기회였지만, 받아들인다면 자신이 오랫동안 함께 일해 온 지역 작가들과의 프로젝트를 중단해야 했어요.",
      "마침 전시장으로 돌아온 사진작가 도윤은 유나에게 실패를 너무 빨리 판단하지 말라고 했어요. 그는 “관람객 수가 전시의 가치를 완전히 결정하지는 않아”라고 말했어요.",
      "유나는 그 말에 바로 위로받지는 않았어요. 그러나 자신이 무엇을 두려워하는지 생각하게 되었어요. 새로운 선택이 잘못될까 봐 두려운 것이 아니라, 지금까지 쌓아 온 관계를 배신하는 사람이 될까 봐 두려웠던 거예요.",
      "며칠 뒤 유나는 해외 미술관에 조건을 제안했어요. 자리를 수락하되, 지역 작가들과의 협업을 계속할 수 있는 방안을 함께 마련하자는 내용이었어요. 완벽한 해답은 아니었지만, 적어도 자신의 가치와 현실 사이에서 [[타협하다|compromise|To reach an agreement by giving up part of what one wants]]는 방법을 찾은 셈이었어요."
    ],
    translation: [
      "On the final day of the exhibition, curator Yuna remained in the gallery even after all visitors had left. It was a project she had prepared for months, but her heart felt heavy because the number of visitors was lower than expected and the reviews were cool.",
      "That night, Yuna reread an offer from an overseas museum. It was a larger opportunity, but accepting it would mean suspending projects with local artists she had worked with for a long time.",
      "Doyun, a photographer who returned to the gallery, told Yuna not to judge failure too quickly. He said, “Visitor numbers do not completely determine an exhibition’s value.”",
      "Yuna was not immediately comforted by his words. However, they made her consider what she actually feared. She was not afraid that a new choice would be wrong; she was afraid of becoming someone who betrayed the relationships she had built.",
      "A few days later, Yuna proposed conditions to the overseas museum. She would accept the position, but asked them to develop a way for her to continue collaborating with local artists. It was not a perfect answer, but she had found a way to compromise between her values and reality."
    ],
    vocabulary: [
      { word: "큐레이터", meaning: "curator", note: "A person who organizes exhibitions or collections." },
      { word: "냉담하다", meaning: "cold; unenthusiastic", note: "냉담한 평론 = unenthusiastic/cold reviews." },
      { word: "중단하다", meaning: "to suspend; discontinue", note: "프로젝트를 중단하다 = suspend a project." },
      { word: "배신하다", meaning: "to betray", note: "배신하는 사람 = a person who betrays." },
      { word: "협업", meaning: "collaboration", note: "협업하다 = to collaborate." },
      { word: "타협하다", meaning: "to compromise", note: "타협점 = point of compromise." }
    ],
    questions: [
      {
        question: "유나가 해외 미술관의 제안을 망설인 핵심 이유는 무엇이에요?",
        options: ["해외에 가기 싫어서", "지역 작가들과의 관계와 프로젝트를 중단해야 할 수 있어서", "전시회가 너무 성공적이어서"],
        answer: 1
      },
      {
        question: "도윤의 말은 어떤 역할을 해요?",
        options: ["유나가 두려움의 진짜 이유를 생각하게 한다", "유나에게 전시를 포기하라고 한다", "유나를 비판한다"],
        answer: 0
      },
      {
        question: "유나는 결국 어떤 결정을 내렸어요?",
        options: ["두 기회를 모두 거절했다", "해외 자리를 받아들이되 협업을 이어 갈 조건을 제안했다", "사진작가가 되기로 했다"],
        answer: 1
      }
    ]
  }
];

let currentStory = null;
let showTranslation = false;
let storyFontSize = 1.18;
let currentGloss = null;

const storyGrid = document.getElementById("storyGrid");
const storyCount = document.getElementById("storyCount");
const genreFilter = document.getElementById("genreFilter");
const levelFilter = document.getElementById("levelFilter");
const libraryView = document.getElementById("libraryView");
const readerView = document.getElementById("readerView");
const completedCount = document.getElementById("completedCount");

function getCompletedStories() {
  try {
    return JSON.parse(localStorage.getItem("iyagigilCompletedStories")) || [];
  } catch {
    return [];
  }
}

function saveCompletedStories(completedStories) {
  localStorage.setItem(
    "iyagigilCompletedStories",
    JSON.stringify(completedStories)
  );
}

function updateCompletedCount() {
  completedCount.textContent = getCompletedStories().length;
}

function isCompleted(id) {
  return getCompletedStories().includes(id);
}

function renderStoryCards() {
  const selectedGenre = genreFilter.value;
  const selectedLevel = levelFilter.value;

  const filteredStories = stories.filter((story) => {
    const genreMatches =
      selectedGenre === "all" || story.genre === selectedGenre;
    const levelMatches =
      selectedLevel === "all" || story.level === selectedLevel;

    return genreMatches && levelMatches;
  });

  storyCount.textContent = `${filteredStories.length} story${
    filteredStories.length === 1 ? "" : "ies"
  }`;

  if (!filteredStories.length) {
    storyGrid.innerHTML = `
      <div class="empty-state">
        No stories match those filters yet. Try another level or story type.
      </div>
    `;
    return;
  }

  storyGrid.innerHTML = filteredStories
    .map(
      (story) => `
        <article class="story-card">
          <div class="story-card-top" style="--card-color: ${story.color}">
            <span class="story-card-icon">${story.icon}</span>
          </div>

          <div class="story-card-body">
            <div class="card-badges">
              <span class="genre-label">${genreNames[story.genre]}</span>
              <span class="level-label">${levelNames[story.level]}</span>
              ${
                isCompleted(story.id)
                  ? `<span class="completed-badge">Completed ✓</span>`
                  : ""
              }
            </div>

            <h3>${story.titleKo}</h3>
            <p class="english-title">${story.titleEn}</p>
            <p class="description">${story.description}</p>

            <button class="primary-button open-story-button" data-story-id="${story.id}">
              Read story
            </button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".open-story-button").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedStory = stories.find(
        (story) => story.id === button.dataset.storyId
      );
      openStory(selectedStory);
    });
  });
}

function parseTextWithGlosses(text) {
  /*
    [[Korean|meaning|note]]
    turns into a button that opens the glossary panel.
  */
  return text.replace(
    /\[\[([^|]+)\|([^|]+)\|?([^\]]*)\]\]/g,
    (_, word, meaning, note) => {
      const safeWord = escapeHtml(word);
      const safeMeaning = escapeHtml(meaning);
      const safeNote = escapeHtml(note || "");

      return `
        <button
          class="vocab-word"
          data-word="${safeWord}"
          data-meaning="${safeMeaning}"
          data-note="${safeNote}"
        >${safeWord}</button>
      `;
    }
  );
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function openStory(story) {
  currentStory = story;
  showTranslation = false;
  currentGloss = null;

  document.getElementById("readerGenre").textContent = genreNames[story.genre];
  document.getElementById("readerLevel").textContent = levelNames[story.level];
  document.getElementById("readerTitleKo").textContent = story.titleKo;
  document.getElementById("readerTitleEn").textContent = story.titleEn;

  document.getElementById("storyText").innerHTML = story.text
    .map((paragraph) => `<p>${parseTextWithGlosses(paragraph)}</p>`)
    .join("");

  document.getElementById("storyTranslation").innerHTML = story.translation
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  renderVocabulary(story.vocabulary);
  renderQuiz(story.questions);
  resetGlossary();
  attachGlossListeners();

  document.getElementById("translationBox").classList.add("hidden");
  document.getElementById("toggleTranslationButton").textContent =
    "Show English";
  document.getElementById("quizFeedback").className = "quiz-feedback hidden";
  document.getElementById("quizFeedback").textContent = "";

  libraryView.classList.add("hidden");
  readerView.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderVocabulary(vocabulary) {
  const vocabularyList = document.getElementById("vocabularyList");

  vocabularyList.innerHTML = vocabulary
    .map(
      (item) => `
        <div class="vocabulary-item">
          <button
            class="vocabulary-button"
            data-word="${escapeHtml(item.word)}"
            data-meaning="${escapeHtml(item.meaning)}"
            data-note="${escapeHtml(item.note || "")}"
          >
            ${item.word} 🔊
          </button>
          <p>${item.meaning}</p>
        </div>
      `
    )
    .join("");

  document.querySelectorAll(".vocabulary-button").forEach((button) => {
    button.addEventListener("click", () => {
      showGloss(
        button.dataset.word,
        button.dataset.meaning,
        button.dataset.note
      );
      speakKorean(button.dataset.word);
    });
  });
}

function attachGlossListeners() {
  document.querySelectorAll(".vocab-word").forEach((button) => {
    button.addEventListener("click", () => {
      showGloss(
        button.dataset.word,
        button.dataset.meaning,
        button.dataset.note
      );
    });
  });
}

function showGloss(word, meaning, note = "") {
  currentGloss = word;
  document.getElementById("glossWord").textContent = word;
  document.getElementById("glossMeaning").textContent = meaning;
  document.getElementById("glossNote").textContent = note;
  document.getElementById("speakWordButton").classList.remove("hidden");
}

function resetGlossary() {
  document.getElementById("glossWord").textContent = "Tap a word";
  document.getElementById("glossMeaning").textContent =
    "Highlighted words in the story will show a definition here.";
  document.getElementById("glossNote").textContent = "";
  document.getElementById("speakWordButton").classList.add("hidden");
}

function renderQuiz(questions) {
  const quizForm = document.getElementById("quizForm");

  quizForm.innerHTML = questions
    .map(
      (question, index) => `
        <fieldset class="quiz-question">
          <legend>${index + 1}. ${question.question}</legend>
          ${question.options
            .map(
              (option, optionIndex) => `
                <label class="quiz-option">
                  <input
                    type="radio"
                    name="question-${index}"
                    value="${optionIndex}"
                  />
                  ${option}
                </label>
              `
            )
            .join("")}
        </fieldset>
      `
    )
    .join("");
}

function checkQuiz() {
  if (!currentStory) return;

  let correctAnswers = 0;
  const unanswered = [];

  currentStory.questions.forEach((question, index) => {
    const selected = document.querySelector(
      `input[name="question-${index}"]:checked`
    );

    if (!selected) {
      unanswered.push(index + 1);
      return;
    }

    if (Number(selected.value) === question.answer) {
      correctAnswers += 1;
    }
  });

  const feedback = document.getElementById("quizFeedback");
  feedback.classList.remove("hidden", "good", "try-again");

  if (unanswered.length) {
    feedback.classList.add("try-again");
    feedback.textContent = `Please answer question${unanswered.length > 1 ? "s" : ""} ${unanswered.join(", ")} before checking.`;
    return;
  }

  const total = currentStory.questions.length;

  if (correctAnswers === total) {
    feedback.classList.add("good");
    feedback.textContent = `Excellent — ${correctAnswers}/${total} correct. You understood the key ideas in this story.`;
  } else {
    feedback.classList.add("try-again");
    feedback.textContent = `You got ${correctAnswers}/${total} correct. Read the story once more, especially the paragraph connected to each missed question.`;
  }
}

function speakKorean(text) {
  if (!("speechSynthesis" in window)) {
    alert("Your browser does not support text-to-speech.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ko-KR";
  utterance.rate = 0.82;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const koreanVoice = voices.find((voice) =>
    voice.lang.toLowerCase().startsWith("ko")
  );

  if (koreanVoice) {
    utterance.voice = koreanVoice;
  }

  window.speechSynthesis.speak(utterance);
}

function getPlainStoryText() {
  if (!currentStory) return "";

  return currentStory.text
    .join(" ")
    .replace(/\[\[([^|]+)\|[^|]+\|?[^\]]*\]\]/g, "$1");
}

function finishStory() {
  if (!currentStory) return;

  const completedStories = getCompletedStories();

  if (!completedStories.includes(currentStory.id)) {
    completedStories.push(currentStory.id);
    saveCompletedStories(completedStories);
    updateCompletedCount();
    renderStoryCards();
  }

  const button = document.getElementById("finishStoryButton");
  button.textContent = "Completed ✓";
  button.disabled = true;
}

function returnToLibrary() {
  readerView.classList.add("hidden");
  libraryView.classList.remove("hidden");
  renderStoryCards();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createGeneratedDramaStory(level) {
  const generatedStoryOptions = {
    beginner: [
      {
        titleKo: "같은 버스",
        titleEn: "The Same Bus",
        text: [
          "수아는 매일 아침 같은 버스를 타요. 버스에는 항상 창가에 앉는 남자가 있어요.",
          "어느 날 수아는 지갑을 집에 두고 왔어요. 카드를 찾을 수 없어서 당황했어요.",
          "그 남자는 조용히 수아의 버스비를 내 줬어요. 수아는 “정말 고마워요”라고 말했어요.",
          "다음 날, 수아는 작은 커피를 샀어요. 그리고 창가의 남자에게 커피를 줬어요.",
          "두 사람은 버스가 학교 앞에 도착할 때까지 이야기했어요."
        ],
        translation: [
          "Sua takes the same bus every morning. There is always a man who sits by the window.",
          "One day, Sua left her wallet at home. She could not find her card and became embarrassed.",
          "The man quietly paid Sua’s bus fare. Sua said, “Thank you so much.”",
          "The next day, Sua bought a small coffee. Then she gave it to the man by the window.",
          "The two talked until the bus arrived in front of the school."
        ]
      }
    ],
    elementary: [
      {
        titleKo: "잘못 온 문자",
        titleEn: "The Text Sent to the Wrong Person",
        text: [
          "하늘은 친구에게 보낼 문자를 잘못된 번호로 보냈어요. 문자에는 “오늘 정말 힘들었어. 아이스크림 먹고 싶어”라고 쓰여 있었어요.",
          "몇 분 후, 모르는 번호에서 답장이 왔어요. “저도요. 특히 초콜릿 아이스크림이요.”",
          "하늘은 부끄러웠지만 웃음이 났어요. 두 사람은 짧은 문자를 몇 번 더 주고받았어요.",
          "그 사람은 같은 동네 서점에서 일한다고 했어요. 하늘은 다음 날 서점에 갔어요.",
          "계산대 앞에는 초콜릿 아이스크림을 들고 있는 사람이 있었어요."
        ],
        translation: [
          "Haneul sent a text meant for her friend to the wrong number. It said, “Today was really hard. I want to eat ice cream.”",
          "A few minutes later, a reply came from an unknown number. “Me too. Especially chocolate ice cream.”",
          "Haneul felt embarrassed but started to laugh. The two exchanged a few more short messages.",
          "The person said they worked at a bookstore in the same neighborhood. Haneul went to the bookstore the next day.",
          "In front of the counter stood someone holding chocolate ice cream."
        ]
      }
    ],
    intermediate: [
      {
        titleKo: "돌아온 편지",
        titleEn: "The Returned Letter",
        text: [
          "유진은 이사 준비를 하다가 책장 뒤에서 오래된 편지 한 장을 발견했어요. 봉투에는 자신의 이름이 적혀 있었지만, 주소가 잘못되어 배달되지 않았던 편지였어요.",
          "편지는 대학 시절 가장 가까웠던 친구가 쓴 것이었어요. 두 사람은 사소한 다툼 뒤에 연락을 끊었고, 유진은 그 친구가 먼저 떠났다고 생각했어요.",
          "편지에는 사과와 함께, 언젠가 다시 이야기할 수 있기를 바란다는 문장이 적혀 있었어요. 날짜를 보니 편지는 거의 십 년 전의 것이었어요.",
          "유진은 한참 동안 망설이다가 친구의 이름을 검색했어요. 다행히 친구는 같은 도시에 살고 있었어요.",
          "유진은 짧은 메시지를 보냈어요. “조금 늦었지만, 네 편지를 이제 읽었어.”"
        ],
        translation: [
          "While preparing to move, Yujin found an old letter behind a bookshelf. Her name was written on the envelope, but the address had been wrong, so it had never been delivered.",
          "The letter was from the friend she had been closest to in university. After a minor argument, they had stopped talking, and Yujin had believed that the friend had left first.",
          "The letter contained an apology and a sentence saying that the friend hoped they could talk again someday. Looking at the date, Yujin saw that it had been written almost ten years earlier.",
          "After hesitating for a long time, Yujin searched for her friend’s name. Fortunately, the friend still lived in the same city.",
          "Yujin sent a short message: “It is a little late, but I have finally read your letter.”"
        ]
      }
    ],
    "high-intermediate": [
      {
        titleKo: "계약이 끝나는 날",
        titleEn: "The Day the Contract Ended",
        text: [
          "독립 출판사에서 일하는 현우는 계약 만료를 일주일 앞두고 대형 출판사로부터 이직 제안을 받았어요. 더 안정적인 조건과 분명한 승진 경로가 제시되었지만, 지금의 회사는 그가 처음으로 자신의 기획을 믿어 준 곳이었어요.",
          "결정을 어렵게 만든 것은 회사의 상황이었어요. 최근 판매 부진으로 동료들이 하나둘 떠나는 가운데, 현우마저 떠난다면 남은 팀의 부담이 커질 것이 분명했어요.",
          "그러나 현우의 선배는 죄책감만으로 미래를 결정해서는 안 된다고 말했어요. 조직에 대한 충성은 중요하지만, 개인의 성장과 삶의 방향 역시 쉽게 양보할 수 없는 가치라는 것이었어요.",
          "현우는 결국 제안을 수락했지만, 떠나기 전 자신이 진행하던 신인 작가 프로젝트를 끝까지 정리하기로 했어요. 이는 누구에게도 완벽한 선택은 아니었지만, 책임을 회피하지 않으면서 다음 단계로 나아가기 위한 그의 방식이었어요."
        ],
        translation: [
          "Hyunwoo, who worked at an independent publishing house, received an offer from a major publisher one week before his contract ended. It offered more stable conditions and a clear promotion path, but his current company was the first place to believe in his editorial ideas.",
          "What made the decision difficult was the company’s situation. As colleagues were leaving one by one because of recent poor sales, it was clear that the burden on the remaining team would grow if Hyunwoo also left.",
          "However, Hyunwoo’s senior told him not to decide his future out of guilt alone. Loyalty to an organization matters, but personal growth and one’s direction in life are also values that cannot easily be given up.",
          "Hyunwoo ultimately accepted the offer, but decided to fully organize and complete the new-writer project he had been managing before leaving. It was not a perfect choice for anyone, but it was his way of moving to the next stage without avoiding responsibility."
        ]
      }
    ]
  };

  const selected = generatedStoryOptions[level][0];

  return {
    id: `generated-${level}-${Date.now()}`,
    genre: "drama",
    level,
    icon: "✨",
    color: "#eadcf6",
    titleKo: selected.titleKo,
    titleEn: selected.titleEn,
    description: "An original, locally generated K-drama-style reading.",
    text: selected.text,
    translation: selected.translation,
    vocabulary: extractDefaultVocabulary(level),
    questions: createGeneratedQuestions(level)
  };
}

function extractDefaultVocabulary(level) {
  const vocabularyByLevel = {
    beginner: [
      { word: "버스비", meaning: "bus fare", note: "버스 + 비 (fee/cost)." },
      { word: "당황하다", meaning: "to be flustered", note: "당황했어요 = was flustered." },
      { word: "도착하다", meaning: "to arrive", note: "학교 앞에 도착하다 = arrive in front of the school." }
    ],
    elementary: [
      { word: "잘못", meaning: "wrongly; by mistake", note: "잘못 보내다 = send to the wrong place/person." },
      { word: "답장", meaning: "reply (to a message or letter)", note: "답장이 오다 = a reply arrives." },
      { word: "계산대", meaning: "checkout counter", note: "" }
    ],
    intermediate: [
      { word: "봉투", meaning: "envelope", note: "" },
      { word: "사소하다", meaning: "minor; trivial", note: "사소한 다툼 = a minor argument." },
      { word: "망설이다", meaning: "to hesitate", note: "" }
    ],
    "high-intermediate": [
      { word: "계약 만료", meaning: "contract expiration", note: "만료되다 = to expire." },
      { word: "이직", meaning: "changing jobs", note: "이직 제안 = job-change offer." },
      { word: "회피하다", meaning: "to avoid; evade", note: "책임을 회피하다 = evade responsibility." }
    ]
  };

  return vocabularyByLevel[level];
}

function createGeneratedQuestions(level) {
  const questionsByLevel = {
    beginner: [
      {
        question: "수아는 무엇을 집에 두고 왔어요?",
        options: ["지갑", "우산", "책"],
        answer: 0
      },
      {
        question: "남자는 수아를 어떻게 도와줬어요?",
        options: ["커피를 샀어요", "버스비를 내 줬어요", "학교까지 걸어갔어요"],
        answer: 1
      }
    ],
    elementary: [
      {
        question: "하늘은 누구에게 문자를 잘못 보냈어요?",
        options: ["모르는 사람", "선생님", "가족"],
        answer: 0
      },
      {
        question: "그 사람은 어디에서 일했어요?",
        options: ["카페", "서점", "학교"],
        answer: 1
      }
    ],
    intermediate: [
      {
        question: "유진이 발견한 것은 무엇이에요?",
        options: ["오래된 편지", "사진", "열쇠"],
        answer: 0
      },
      {
        question: "유진은 마지막에 무엇을 했어요?",
        options: ["편지를 버렸어요", "친구에게 메시지를 보냈어요", "다른 도시로 이사했어요"],
        answer: 1
      }
    ],
    "high-intermediate": [
      {
        question: "현우가 이직을 망설인 이유는 무엇이에요?",
        options: ["새 회사가 너무 멀어서", "현재 회사와 동료들에 대한 책임감 때문에", "출판 일을 싫어해서"],
        answer: 1
      },
      {
        question: "현우는 어떤 방식으로 결정을 내렸어요?",
        options: ["제안을 거절했어요", "프로젝트를 정리한 뒤 이직하기로 했어요", "아무에게도 말하지 않고 떠났어요"],
        answer: 1
      }
    ]
  };

  return questionsByLevel[level];
}

/* Event listeners */

genreFilter.addEventListener("change", renderStoryCards);
levelFilter.addEventListener("change", renderStoryCards);

document.getElementById("resetFiltersButton").addEventListener("click", () => {
  genreFilter.value = "all";
  levelFilter.value = "all";
  renderStoryCards();
});

document.getElementById("backToLibraryButton").addEventListener("click", returnToLibrary);
document.getElementById("homeButton").addEventListener("click", (event) => {
  event.preventDefault();
  returnToLibrary();
});

document.getElementById("toggleTranslationButton").addEventListener("click", () => {
  showTranslation = !showTranslation;

  document
    .getElementById("translationBox")
    .classList.toggle("hidden", !showTranslation);

  document.getElementById("toggleTranslationButton").textContent = showTranslation
    ? "Hide English"
    : "Show English";
});

document.getElementById("speakStoryButton").addEventListener("click", () => {
  speakKorean(getPlainStoryText());
});

document.getElementById("speakWordButton").addEventListener("click", () => {
  if (currentGloss) {
    speakKorean(currentGloss);
  }
});

document.getElementById("increaseTextButton").addEventListener("click", () => {
  storyFontSize = Math.min(storyFontSize + 0.1, 1.8);
  document.documentElement.style.setProperty("--story-size", `${storyFontSize}rem`);
});

document.getElementById("decreaseTextButton").addEventListener("click", () => {
  storyFontSize = Math.max(storyFontSize - 0.1, 0.9);
  document.documentElement.style.setProperty("--story-size", `${storyFontSize}rem`);
});

document.getElementById("checkAnswersButton").addEventListener("click", (event) => {
  event.preventDefault();
  checkQuiz();
});

document.getElementById("finishStoryButton").addEventListener("click", finishStory);

document.getElementById("nextStoryButton").addEventListener("click", returnToLibrary);

document.getElementById("generateStoryButton").addEventListener("click", () => {
  const level = document.getElementById("generatorLevel").value;
  const generatedStory = createGeneratedDramaStory(level);
  openStory(generatedStory);
});

/* Initialization */
updateCompletedCount();
renderStoryCards();
