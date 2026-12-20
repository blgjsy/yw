/* ============================================================
   文言实词 · 江湖对决 — 实词义项库（words.js）
   内容为标准 JSON；外层 var 仅用于 <script> 直接加载。
   字段：
     schemaVersion 数据结构版本
     words[].id      实词 ID（w0001）
     words[].word    实词/词条文本
     words[].senses  义项数组
       id            义项 ID（w0001.a1）
       text          义项文本
       valid         true=该词的真实义项；false=错误误导项
   ============================================================ */
var WORD_BANK = {
  "schemaVersion": 1,
  "words": [
    {
      "id": "w0001",
      "word": "爱",
      "senses": [
        {
          "id": "w0001.a1",
          "text": "吝惜、舍不得",
          "valid": true
        },
        {
          "id": "w0001.a2",
          "text": "爱惜人才",
          "valid": false
        },
        {
          "id": "w0001.a3",
          "text": "喜爱",
          "valid": false
        },
        {
          "id": "w0001.a4",
          "text": "爱护",
          "valid": false
        },
        {
          "id": "w0001.a5",
          "text": "爱惜",
          "valid": false
        },
        {
          "id": "w0001.a6",
          "text": "喜爱，爱护",
          "valid": true
        }
      ]
    },
    {
      "id": "w0002",
      "word": "兵",
      "senses": [
        {
          "id": "w0002.a1",
          "text": "兵器",
          "valid": true
        },
        {
          "id": "w0002.a2",
          "text": "士兵",
          "valid": false
        },
        {
          "id": "w0002.a3",
          "text": "军队",
          "valid": true
        },
        {
          "id": "w0002.a4",
          "text": "战争",
          "valid": false
        },
        {
          "id": "w0002.a5",
          "text": "军事",
          "valid": false
        }
      ]
    },
    {
      "id": "w0003",
      "word": "察",
      "senses": [
        {
          "id": "w0003.a1",
          "text": "考察后推举",
          "valid": true
        },
        {
          "id": "w0003.a2",
          "text": "体察、明白",
          "valid": true
        },
        {
          "id": "w0003.a3",
          "text": "明察、弄清",
          "valid": true
        },
        {
          "id": "w0003.a4",
          "text": "仔细观察",
          "valid": true
        },
        {
          "id": "w0003.a5",
          "text": "观察",
          "valid": false
        },
        {
          "id": "w0003.a6",
          "text": "明察",
          "valid": false
        },
        {
          "id": "w0003.a7",
          "text": "苛察",
          "valid": false
        },
        {
          "id": "w0003.a8",
          "text": "考察",
          "valid": false
        },
        {
          "id": "w0003.a9",
          "text": "觉察",
          "valid": false
        },
        {
          "id": "w0003.a10",
          "text": "察觉",
          "valid": false
        },
        {
          "id": "w0003.a11",
          "text": "考察推举",
          "valid": false
        },
        {
          "id": "w0003.a12",
          "text": "细看，观察",
          "valid": true
        },
        {
          "id": "w0003.a13",
          "text": "考察，明察",
          "valid": true
        }
      ]
    },
    {
      "id": "w0004",
      "word": "辞",
      "senses": [
        {
          "id": "w0004.a1",
          "text": "推辞、拒绝",
          "valid": true
        },
        {
          "id": "w0004.a2",
          "text": "告辞、辞别",
          "valid": true
        },
        {
          "id": "w0004.a3",
          "text": "言辞",
          "valid": false
        },
        {
          "id": "w0004.a4",
          "text": "文辞",
          "valid": false
        },
        {
          "id": "w0004.a5",
          "text": "辞别",
          "valid": false
        },
        {
          "id": "w0004.a6",
          "text": "推辞",
          "valid": false
        },
        {
          "id": "w0004.a7",
          "text": "言辞，文辞",
          "valid": true
        }
      ]
    },
    {
      "id": "w0005",
      "word": "道",
      "senses": [
        {
          "id": "w0005.a1",
          "text": "风尚",
          "valid": true
        },
        {
          "id": "w0005.a2",
          "text": "规律、道理",
          "valid": true
        },
        {
          "id": "w0005.a3",
          "text": "道路",
          "valid": true
        },
        {
          "id": "w0005.a4",
          "text": "说",
          "valid": false
        },
        {
          "id": "w0005.a5",
          "text": "道理",
          "valid": false
        },
        {
          "id": "w0005.a6",
          "text": "道德",
          "valid": false
        },
        {
          "id": "w0005.a7",
          "text": "说，讲",
          "valid": true
        }
      ]
    },
    {
      "id": "w0006",
      "word": "度",
      "senses": [
        {
          "id": "w0006.a1",
          "text": "估计、揣测",
          "valid": true
        },
        {
          "id": "w0006.a2",
          "text": "计划、主张",
          "valid": true
        },
        {
          "id": "w0006.a3",
          "text": "尺度",
          "valid": false
        },
        {
          "id": "w0006.a4",
          "text": "制度",
          "valid": false
        },
        {
          "id": "w0006.a5",
          "text": "渡过",
          "valid": false
        },
        {
          "id": "w0006.a6",
          "text": "度过",
          "valid": false
        },
        {
          "id": "w0006.a7",
          "text": "度量",
          "valid": false
        },
        {
          "id": "w0006.a8",
          "text": "法度",
          "valid": false
        },
        {
          "id": "w0006.a9",
          "text": "量长短",
          "valid": true
        },
        {
          "id": "w0006.a10",
          "text": "制度，法度",
          "valid": true
        }
      ]
    },
    {
      "id": "w0007",
      "word": "负",
      "senses": [
        {
          "id": "w0007.a1",
          "text": "依仗、凭借",
          "valid": true
        },
        {
          "id": "w0007.a2",
          "text": "承担、支撑",
          "valid": true
        },
        {
          "id": "w0007.a3",
          "text": "违背",
          "valid": false
        },
        {
          "id": "w0007.a4",
          "text": "背着",
          "valid": false
        },
        {
          "id": "w0007.a5",
          "text": "辜负",
          "valid": false
        },
        {
          "id": "w0007.a6",
          "text": "失败",
          "valid": false
        },
        {
          "id": "w0007.a7",
          "text": "背，承担",
          "valid": true
        },
        {
          "id": "w0007.a8",
          "text": "违背，辜负",
          "valid": true
        }
      ]
    },
    {
      "id": "w0008",
      "word": "故",
      "senses": [
        {
          "id": "w0008.a1",
          "text": "旧交情",
          "valid": true
        },
        {
          "id": "w0008.a2",
          "text": "旧、原来的",
          "valid": true
        },
        {
          "id": "w0008.a3",
          "text": "旧的、原来的",
          "valid": true
        },
        {
          "id": "w0008.a4",
          "text": "本来、原来",
          "valid": true
        },
        {
          "id": "w0008.a5",
          "text": "仍然、还是",
          "valid": true
        },
        {
          "id": "w0008.a6",
          "text": "缘故",
          "valid": false
        },
        {
          "id": "w0008.a7",
          "text": "故意",
          "valid": false
        },
        {
          "id": "w0008.a8",
          "text": "所以",
          "valid": false
        },
        {
          "id": "w0008.a9",
          "text": "缘故，原因",
          "valid": true
        },
        {
          "id": "w0008.a10",
          "text": "所以，因此",
          "valid": true
        }
      ]
    },
    {
      "id": "w0009",
      "word": "顾",
      "senses": [
        {
          "id": "w0009.a1",
          "text": "只是、不过",
          "valid": true
        },
        {
          "id": "w0009.a2",
          "text": "回头看",
          "valid": true
        },
        {
          "id": "w0009.a3",
          "text": "拜访、看望",
          "valid": true
        },
        {
          "id": "w0009.a4",
          "text": "看、回看",
          "valid": true
        },
        {
          "id": "w0009.a5",
          "text": "顾及",
          "valid": false
        },
        {
          "id": "w0009.a6",
          "text": "拜访",
          "valid": true
        },
        {
          "id": "w0009.a7",
          "text": "照顾",
          "valid": false
        }
      ]
    },
    {
      "id": "w0010",
      "word": "过",
      "senses": [
        {
          "id": "w0010.a1",
          "text": "责备",
          "valid": true
        },
        {
          "id": "w0010.a2",
          "text": "错误、过错",
          "valid": true
        },
        {
          "id": "w0010.a3",
          "text": "拜访",
          "valid": false
        },
        {
          "id": "w0010.a4",
          "text": "经过",
          "valid": false
        },
        {
          "id": "w0010.a5",
          "text": "过错",
          "valid": false
        },
        {
          "id": "w0010.a6",
          "text": "超过",
          "valid": false
        },
        {
          "id": "w0010.a7",
          "text": "拜访，经过",
          "valid": true
        },
        {
          "id": "w0010.a8",
          "text": "过错，过失",
          "valid": true
        }
      ]
    },
    {
      "id": "w0011",
      "word": "疾",
      "senses": [
        {
          "id": "w0011.a1",
          "text": "强劲、洪亮",
          "valid": true
        },
        {
          "id": "w0011.a2",
          "text": "痛恨、痛心",
          "valid": true
        },
        {
          "id": "w0011.a3",
          "text": "快速",
          "valid": false
        },
        {
          "id": "w0011.a4",
          "text": "痛恨",
          "valid": false
        },
        {
          "id": "w0011.a5",
          "text": "疾病",
          "valid": false
        },
        {
          "id": "w0011.a6",
          "text": "强",
          "valid": false
        },
        {
          "id": "w0011.a7",
          "text": "病，疾病",
          "valid": true
        },
        {
          "id": "w0011.a8",
          "text": "快，急速",
          "valid": true
        }
      ]
    },
    {
      "id": "w0012",
      "word": "就",
      "senses": [
        {
          "id": "w0012.a1",
          "text": "靠近、放到",
          "valid": true
        },
        {
          "id": "w0012.a2",
          "text": "走向、接近",
          "valid": true
        },
        {
          "id": "w0012.a3",
          "text": "走向、趋近",
          "valid": true
        },
        {
          "id": "w0012.a4",
          "text": "即将",
          "valid": false
        },
        {
          "id": "w0012.a5",
          "text": "担任",
          "valid": false
        },
        {
          "id": "w0012.a6",
          "text": "成就",
          "valid": false
        },
        {
          "id": "w0012.a7",
          "text": "即使",
          "valid": false
        },
        {
          "id": "w0012.a8",
          "text": "就任",
          "valid": false
        },
        {
          "id": "w0012.a9",
          "text": "就职",
          "valid": false
        },
        {
          "id": "w0012.a10",
          "text": "就是",
          "valid": false
        },
        {
          "id": "w0012.a11",
          "text": "赴任，就职",
          "valid": true
        }
      ]
    },
    {
      "id": "w0013",
      "word": "举",
      "senses": [
        {
          "id": "w0013.a1",
          "text": "攻取、占领",
          "valid": true
        },
        {
          "id": "w0013.a2",
          "text": "承受、胜任",
          "valid": true
        },
        {
          "id": "w0013.a3",
          "text": "全",
          "valid": false
        },
        {
          "id": "w0013.a4",
          "text": "举起",
          "valid": false
        },
        {
          "id": "w0013.a5",
          "text": "推举",
          "valid": false
        },
        {
          "id": "w0013.a6",
          "text": "举起，抬起",
          "valid": true
        },
        {
          "id": "w0013.a7",
          "text": "推举，选拔",
          "valid": true
        }
      ]
    },
    {
      "id": "w0014",
      "word": "绝",
      "senses": [
        {
          "id": "w0014.a1",
          "text": "横渡",
          "valid": true
        },
        {
          "id": "w0014.a2",
          "text": "横越、飞渡",
          "valid": true
        },
        {
          "id": "w0014.a3",
          "text": "极、非常",
          "valid": true
        },
        {
          "id": "w0014.a4",
          "text": "隔绝",
          "valid": false
        },
        {
          "id": "w0014.a5",
          "text": "断绝",
          "valid": false
        },
        {
          "id": "w0014.a6",
          "text": "绝交",
          "valid": false
        },
        {
          "id": "w0014.a7",
          "text": "极",
          "valid": false
        },
        {
          "id": "w0014.a8",
          "text": "断绝，杜绝",
          "valid": true
        }
      ]
    },
    {
      "id": "w0015",
      "word": "信",
      "senses": [
        {
          "id": "w0015.a1",
          "text": "诚信、诚实",
          "valid": true
        },
        {
          "id": "w0015.a2",
          "text": "随意、任凭",
          "valid": true
        },
        {
          "id": "w0015.a3",
          "text": "信用、诚信",
          "valid": true
        },
        {
          "id": "w0015.a4",
          "text": "确实、实在",
          "valid": true
        },
        {
          "id": "w0015.a5",
          "text": "相信",
          "valid": false
        },
        {
          "id": "w0015.a6",
          "text": "书信",
          "valid": false
        },
        {
          "id": "w0015.a7",
          "text": "确实",
          "valid": false
        },
        {
          "id": "w0015.a8",
          "text": "信使",
          "valid": false
        },
        {
          "id": "w0015.a9",
          "text": "诚信",
          "valid": false
        },
        {
          "id": "w0015.a10",
          "text": "信用",
          "valid": false
        },
        {
          "id": "w0015.a11",
          "text": "信件",
          "valid": false
        },
        {
          "id": "w0015.a12",
          "text": "诚信，信用",
          "valid": true
        }
      ]
    },
    {
      "id": "w0016",
      "word": "谢",
      "senses": [
        {
          "id": "w0016.a1",
          "text": "道歉、谢罪",
          "valid": true
        },
        {
          "id": "w0016.a2",
          "text": "辞别",
          "valid": false
        },
        {
          "id": "w0016.a3",
          "text": "感谢",
          "valid": false
        },
        {
          "id": "w0016.a4",
          "text": "推辞",
          "valid": false
        },
        {
          "id": "w0016.a5",
          "text": "推辞，辞别",
          "valid": true
        }
      ]
    },
    {
      "id": "w0017",
      "word": "兴",
      "senses": [
        {
          "id": "w0017.a1",
          "text": "兴起、起",
          "valid": true
        },
        {
          "id": "w0017.a2",
          "text": "兴起、产生",
          "valid": true
        },
        {
          "id": "w0017.a3",
          "text": "复兴",
          "valid": false
        },
        {
          "id": "w0017.a4",
          "text": "高兴",
          "valid": false
        },
        {
          "id": "w0017.a5",
          "text": "兴办",
          "valid": false
        },
        {
          "id": "w0017.a6",
          "text": "兴趣",
          "valid": false
        },
        {
          "id": "w0017.a7",
          "text": "兴盛",
          "valid": false
        },
        {
          "id": "w0017.a8",
          "text": "发动",
          "valid": false
        },
        {
          "id": "w0017.a9",
          "text": "兴起，发动",
          "valid": true
        },
        {
          "id": "w0017.a10",
          "text": "使……兴盛",
          "valid": true
        }
      ]
    },
    {
      "id": "w0018",
      "word": "致",
      "senses": [
        {
          "id": "w0018.a1",
          "text": "情致、意趣",
          "valid": true
        },
        {
          "id": "w0018.a2",
          "text": "送达、到达",
          "valid": true
        },
        {
          "id": "w0018.a3",
          "text": "极致",
          "valid": false
        },
        {
          "id": "w0018.a4",
          "text": "送达",
          "valid": false
        },
        {
          "id": "w0018.a5",
          "text": "招致",
          "valid": false
        },
        {
          "id": "w0018.a6",
          "text": "致力",
          "valid": false
        },
        {
          "id": "w0018.a7",
          "text": "情趣",
          "valid": false
        },
        {
          "id": "w0018.a8",
          "text": "招致，招引",
          "valid": true
        },
        {
          "id": "w0018.a9",
          "text": "情趣，情致",
          "valid": true
        }
      ]
    },
    {
      "id": "w0019",
      "word": "修",
      "senses": [
        {
          "id": "w0019.a1",
          "text": "长（寿命长）",
          "valid": true
        },
        {
          "id": "w0019.a2",
          "text": "长、远",
          "valid": true
        },
        {
          "id": "w0019.a3",
          "text": "修缮",
          "valid": false
        },
        {
          "id": "w0019.a4",
          "text": "修治",
          "valid": false
        },
        {
          "id": "w0019.a5",
          "text": "修养",
          "valid": false
        },
        {
          "id": "w0019.a6",
          "text": "修饰",
          "valid": false
        },
        {
          "id": "w0019.a7",
          "text": "美好",
          "valid": false
        },
        {
          "id": "w0019.a8",
          "text": "修理",
          "valid": false
        },
        {
          "id": "w0019.a9",
          "text": "修建，修造",
          "valid": true
        },
        {
          "id": "w0019.a10",
          "text": "长，高",
          "valid": true
        }
      ]
    },
    {
      "id": "w0020",
      "word": "私",
      "senses": [
        {
          "id": "w0020.a1",
          "text": "个人的、私人的",
          "valid": true
        },
        {
          "id": "w0020.a2",
          "text": "自私",
          "valid": false
        },
        {
          "id": "w0020.a3",
          "text": "偏爱",
          "valid": true
        },
        {
          "id": "w0020.a4",
          "text": "私下",
          "valid": false
        },
        {
          "id": "w0020.a5",
          "text": "私下，暗地里",
          "valid": true
        }
      ]
    },
    {
      "id": "w0021",
      "word": "益",
      "senses": [
        {
          "id": "w0021.a1",
          "text": "更加",
          "valid": true
        },
        {
          "id": "w0021.a2",
          "text": "有益",
          "valid": false
        },
        {
          "id": "w0021.a3",
          "text": "利益",
          "valid": false
        },
        {
          "id": "w0021.a4",
          "text": "增加",
          "valid": false
        }
      ]
    },
    {
      "id": "w0022",
      "word": "若",
      "senses": [
        {
          "id": "w0022.a1",
          "text": "你们",
          "valid": true
        },
        {
          "id": "w0022.a2",
          "text": "你、你的",
          "valid": true
        },
        {
          "id": "w0022.a3",
          "text": "如果",
          "valid": false
        },
        {
          "id": "w0022.a4",
          "text": "假如",
          "valid": false
        },
        {
          "id": "w0022.a5",
          "text": "像",
          "valid": false
        },
        {
          "id": "w0022.a6",
          "text": "你，你们",
          "valid": true
        },
        {
          "id": "w0022.a7",
          "text": "如果，假如",
          "valid": true
        }
      ]
    },
    {
      "id": "w0023",
      "word": "曾",
      "senses": [
        {
          "id": "w0023.a1",
          "text": "曾经",
          "valid": true
        },
        {
          "id": "w0023.a2",
          "text": "通「增」",
          "valid": false
        },
        {
          "id": "w0023.a3",
          "text": "增加",
          "valid": false
        },
        {
          "id": "w0023.a4",
          "text": "竟然",
          "valid": false
        },
        {
          "id": "w0023.a5",
          "text": "竟然，连……都",
          "valid": true
        }
      ]
    },
    {
      "id": "w0024",
      "word": "乘",
      "senses": [
        {
          "id": "w0024.a1",
          "text": "凭借、顺应",
          "valid": true
        },
        {
          "id": "w0024.a2",
          "text": "登上",
          "valid": true
        },
        {
          "id": "w0024.a3",
          "text": "冒着、顶着",
          "valid": true
        },
        {
          "id": "w0024.a4",
          "text": "驾驭、凭借",
          "valid": true
        },
        {
          "id": "w0024.a5",
          "text": "乘坐车马",
          "valid": false
        },
        {
          "id": "w0024.a6",
          "text": "相乘",
          "valid": false
        },
        {
          "id": "w0024.a7",
          "text": "乘车",
          "valid": false
        },
        {
          "id": "w0024.a8",
          "text": "乘法",
          "valid": false
        },
        {
          "id": "w0024.a9",
          "text": "趁着",
          "valid": false
        },
        {
          "id": "w0024.a10",
          "text": "趁着，凭借",
          "valid": true
        },
        {
          "id": "w0024.a11",
          "text": "一车四马，量词",
          "valid": true
        }
      ]
    },
    {
      "id": "w0025",
      "word": "得",
      "senses": [
        {
          "id": "w0025.a1",
          "text": "应该、必须",
          "valid": true
        },
        {
          "id": "w0025.a2",
          "text": "能够",
          "valid": false
        },
        {
          "id": "w0025.a3",
          "text": "得意",
          "valid": false
        },
        {
          "id": "w0025.a4",
          "text": "得到",
          "valid": false
        },
        {
          "id": "w0025.a5",
          "text": "得到，获得",
          "valid": true
        },
        {
          "id": "w0025.a6",
          "text": "能够，可以",
          "valid": true
        }
      ]
    },
    {
      "id": "w0026",
      "word": "非",
      "senses": [
        {
          "id": "w0026.a1",
          "text": "不是",
          "valid": true
        },
        {
          "id": "w0026.a2",
          "text": "责怪",
          "valid": false
        },
        {
          "id": "w0026.a3",
          "text": "错误",
          "valid": false
        },
        {
          "id": "w0026.a4",
          "text": "除非",
          "valid": false
        },
        {
          "id": "w0026.a5",
          "text": "责难",
          "valid": false
        },
        {
          "id": "w0026.a6",
          "text": "错误，不对",
          "valid": true
        }
      ]
    },
    {
      "id": "w0027",
      "word": "复",
      "senses": [
        {
          "id": "w0027.a1",
          "text": "重叠的、双层的",
          "valid": true
        },
        {
          "id": "w0027.a2",
          "text": "回复",
          "valid": false
        },
        {
          "id": "w0027.a3",
          "text": "恢复",
          "valid": true
        },
        {
          "id": "w0027.a4",
          "text": "再次",
          "valid": false
        },
        {
          "id": "w0027.a5",
          "text": "又，再",
          "valid": true
        }
      ]
    },
    {
      "id": "w0028",
      "word": "归",
      "senses": [
        {
          "id": "w0028.a1",
          "text": "回去、回家",
          "valid": true
        },
        {
          "id": "w0028.a2",
          "text": "返回、回家",
          "valid": true
        },
        {
          "id": "w0028.a3",
          "text": "归附、使……归服",
          "valid": true
        },
        {
          "id": "w0028.a4",
          "text": "女子出嫁",
          "valid": true
        },
        {
          "id": "w0028.a5",
          "text": "归还",
          "valid": false
        },
        {
          "id": "w0028.a6",
          "text": "归顺",
          "valid": false
        },
        {
          "id": "w0028.a7",
          "text": "归属",
          "valid": false
        },
        {
          "id": "w0028.a8",
          "text": "归附",
          "valid": false
        },
        {
          "id": "w0028.a9",
          "text": "归宿",
          "valid": false
        },
        {
          "id": "w0028.a10",
          "text": "回去",
          "valid": false
        },
        {
          "id": "w0028.a11",
          "text": "返回",
          "valid": false
        },
        {
          "id": "w0028.a12",
          "text": "结局",
          "valid": false
        }
      ]
    },
    {
      "id": "w0029",
      "word": "国",
      "senses": [
        {
          "id": "w0029.a1",
          "text": "国家（诸侯国）",
          "valid": true
        },
        {
          "id": "w0029.a2",
          "text": "诸侯国",
          "valid": true
        },
        {
          "id": "w0029.a3",
          "text": "国都",
          "valid": false
        },
        {
          "id": "w0029.a4",
          "text": "地域",
          "valid": false
        },
        {
          "id": "w0029.a5",
          "text": "姓氏",
          "valid": false
        },
        {
          "id": "w0029.a6",
          "text": "国家",
          "valid": true
        },
        {
          "id": "w0029.a7",
          "text": "国都，都城",
          "valid": true
        }
      ]
    },
    {
      "id": "w0030",
      "word": "何",
      "senses": [
        {
          "id": "w0030.a1",
          "text": "什么",
          "valid": true
        },
        {
          "id": "w0030.a2",
          "text": "多么",
          "valid": true
        },
        {
          "id": "w0030.a3",
          "text": "为什么",
          "valid": false
        },
        {
          "id": "w0030.a4",
          "text": "哪里",
          "valid": false
        }
      ]
    },
    {
      "id": "w0031",
      "word": "胡",
      "senses": [
        {
          "id": "w0031.a1",
          "text": "为什么",
          "valid": true
        },
        {
          "id": "w0031.a2",
          "text": "为什么、怎么",
          "valid": true
        },
        {
          "id": "w0031.a3",
          "text": "什么",
          "valid": false
        },
        {
          "id": "w0031.a4",
          "text": "胡乱",
          "valid": false
        },
        {
          "id": "w0031.a5",
          "text": "怎么",
          "valid": false
        },
        {
          "id": "w0031.a6",
          "text": "胡人",
          "valid": false
        },
        {
          "id": "w0031.a7",
          "text": "胡须",
          "valid": false
        },
        {
          "id": "w0031.a8",
          "text": "古代北方民族",
          "valid": true
        }
      ]
    },
    {
      "id": "w0032",
      "word": "患",
      "senses": [
        {
          "id": "w0032.a1",
          "text": "忧患、祸患",
          "valid": true
        },
        {
          "id": "w0032.a2",
          "text": "忌妒",
          "valid": false
        },
        {
          "id": "w0032.a3",
          "text": "担心",
          "valid": false
        },
        {
          "id": "w0032.a4",
          "text": "患病",
          "valid": false
        },
        {
          "id": "w0032.a5",
          "text": "祸患，灾祸",
          "valid": true
        },
        {
          "id": "w0032.a6",
          "text": "担忧，忧虑",
          "valid": true
        }
      ]
    },
    {
      "id": "w0033",
      "word": "或",
      "senses": [
        {
          "id": "w0033.a1",
          "text": "有人",
          "valid": true
        },
        {
          "id": "w0033.a2",
          "text": "有时",
          "valid": false
        },
        {
          "id": "w0033.a3",
          "text": "也许",
          "valid": false
        },
        {
          "id": "w0033.a4",
          "text": "或者",
          "valid": false
        },
        {
          "id": "w0033.a5",
          "text": "有人，有的",
          "valid": true
        },
        {
          "id": "w0033.a6",
          "text": "或许，也许",
          "valid": true
        }
      ]
    },
    {
      "id": "w0034",
      "word": "即",
      "senses": [
        {
          "id": "w0034.a1",
          "text": "立即、就",
          "valid": true
        },
        {
          "id": "w0034.a2",
          "text": "就、靠近",
          "valid": true
        },
        {
          "id": "w0034.a3",
          "text": "靠近",
          "valid": false
        },
        {
          "id": "w0034.a4",
          "text": "就是",
          "valid": false
        },
        {
          "id": "w0034.a5",
          "text": "即使",
          "valid": false
        },
        {
          "id": "w0034.a6",
          "text": "立即",
          "valid": false
        }
      ]
    },
    {
      "id": "w0035",
      "word": "既",
      "senses": [
        {
          "id": "w0035.a1",
          "text": "已经、……之后",
          "valid": true
        },
        {
          "id": "w0035.a2",
          "text": "全、都",
          "valid": false
        },
        {
          "id": "w0035.a3",
          "text": "假使",
          "valid": false
        },
        {
          "id": "w0035.a4",
          "text": "既然",
          "valid": false
        },
        {
          "id": "w0035.a5",
          "text": "不久，随后",
          "valid": true
        }
      ]
    },
    {
      "id": "w0036",
      "word": "解",
      "senses": [
        {
          "id": "w0036.a1",
          "text": "解答、解除",
          "valid": true
        },
        {
          "id": "w0036.a2",
          "text": "解开、卸下",
          "valid": true
        },
        {
          "id": "w0036.a3",
          "text": "理解",
          "valid": false
        },
        {
          "id": "w0036.a4",
          "text": "解散",
          "valid": false
        },
        {
          "id": "w0036.a5",
          "text": "解开",
          "valid": false
        },
        {
          "id": "w0036.a6",
          "text": "解救",
          "valid": false
        },
        {
          "id": "w0036.a7",
          "text": "分解",
          "valid": false
        },
        {
          "id": "w0036.a8",
          "text": "理解、懂得",
          "valid": true
        },
        {
          "id": "w0036.a9",
          "text": "剖开，分割",
          "valid": true
        }
      ]
    },
    {
      "id": "w0037",
      "word": "堪",
      "senses": [
        {
          "id": "w0037.a1",
          "text": "能够、忍受",
          "valid": true
        },
        {
          "id": "w0037.a2",
          "text": "能够承受",
          "valid": true
        },
        {
          "id": "w0037.a3",
          "text": "胜任",
          "valid": false
        },
        {
          "id": "w0037.a4",
          "text": "可以",
          "valid": false
        },
        {
          "id": "w0037.a5",
          "text": "堪比",
          "valid": false
        },
        {
          "id": "w0037.a6",
          "text": "忍受不了",
          "valid": false
        },
        {
          "id": "w0037.a7",
          "text": "经受，忍受",
          "valid": true
        },
        {
          "id": "w0037.a8",
          "text": "胜任，担当",
          "valid": true
        }
      ]
    },
    {
      "id": "w0038",
      "word": "类",
      "senses": [
        {
          "id": "w0038.a1",
          "text": "事例、类比",
          "valid": true
        },
        {
          "id": "w0038.a2",
          "text": "像、类似",
          "valid": true
        },
        {
          "id": "w0038.a3",
          "text": "好像",
          "valid": false
        },
        {
          "id": "w0038.a4",
          "text": "类似",
          "valid": false
        },
        {
          "id": "w0038.a5",
          "text": "类别",
          "valid": false
        },
        {
          "id": "w0038.a6",
          "text": "类推",
          "valid": false
        },
        {
          "id": "w0038.a7",
          "text": "种类",
          "valid": false
        }
      ]
    },
    {
      "id": "w0039",
      "word": "莫",
      "senses": [
        {
          "id": "w0039.a1",
          "text": "没有谁",
          "valid": true
        },
        {
          "id": "w0039.a2",
          "text": "暮色",
          "valid": false
        },
        {
          "id": "w0039.a3",
          "text": "不",
          "valid": false
        },
        {
          "id": "w0039.a4",
          "text": "不要",
          "valid": true
        },
        {
          "id": "w0039.a5",
          "text": "没有谁，没有什么",
          "valid": true
        }
      ]
    },
    {
      "id": "w0040",
      "word": "乃",
      "senses": [
        {
          "id": "w0040.a1",
          "text": "于是、就",
          "valid": true
        },
        {
          "id": "w0040.a2",
          "text": "你的",
          "valid": true
        },
        {
          "id": "w0040.a3",
          "text": "是",
          "valid": false
        },
        {
          "id": "w0040.a4",
          "text": "竟然",
          "valid": true
        },
        {
          "id": "w0040.a5",
          "text": "才",
          "valid": false
        },
        {
          "id": "w0040.a6",
          "text": "于是",
          "valid": false
        }
      ]
    },
    {
      "id": "w0041",
      "word": "奇",
      "senses": [
        {
          "id": "w0041.a1",
          "text": "奇特、珍奇",
          "valid": true
        },
        {
          "id": "w0041.a2",
          "text": "出奇",
          "valid": false
        },
        {
          "id": "w0041.a3",
          "text": "奇数",
          "valid": false
        },
        {
          "id": "w0041.a4",
          "text": "认为……奇特",
          "valid": false
        },
        {
          "id": "w0041.a5",
          "text": "奇特，不寻常",
          "valid": true
        },
        {
          "id": "w0041.a6",
          "text": "零数，余数",
          "valid": true
        }
      ]
    },
    {
      "id": "w0042",
      "word": "迁",
      "senses": [
        {
          "id": "w0042.a1",
          "text": "贬谪、放逐",
          "valid": true
        },
        {
          "id": "w0042.a2",
          "text": "调动官职、升迁",
          "valid": true
        },
        {
          "id": "w0042.a3",
          "text": "改变",
          "valid": false
        },
        {
          "id": "w0042.a4",
          "text": "升官",
          "valid": false
        },
        {
          "id": "w0042.a5",
          "text": "迁移",
          "valid": false
        },
        {
          "id": "w0042.a6",
          "text": "变迁",
          "valid": false
        },
        {
          "id": "w0042.a7",
          "text": "迁怒",
          "valid": false
        },
        {
          "id": "w0042.a8",
          "text": "迁移，搬迁",
          "valid": true
        }
      ]
    },
    {
      "id": "w0043",
      "word": "请",
      "senses": [
        {
          "id": "w0043.a1",
          "text": "请允许我",
          "valid": true
        },
        {
          "id": "w0043.a2",
          "text": "邀请",
          "valid": false
        },
        {
          "id": "w0043.a3",
          "text": "请示",
          "valid": false
        },
        {
          "id": "w0043.a4",
          "text": "请求",
          "valid": true
        },
        {
          "id": "w0043.a5",
          "text": "请教",
          "valid": false
        }
      ]
    },
    {
      "id": "w0044",
      "word": "如",
      "senses": [
        {
          "id": "w0044.a1",
          "text": "比得上",
          "valid": true
        },
        {
          "id": "w0044.a2",
          "text": "像",
          "valid": false
        },
        {
          "id": "w0044.a3",
          "text": "如果",
          "valid": false
        },
        {
          "id": "w0044.a4",
          "text": "到……去",
          "valid": false
        },
        {
          "id": "w0044.a5",
          "text": "往，到……去",
          "valid": true
        },
        {
          "id": "w0044.a6",
          "text": "像，如同",
          "valid": true
        }
      ]
    },
    {
      "id": "w0045",
      "word": "涉",
      "senses": [
        {
          "id": "w0045.a1",
          "text": "漫步、走到",
          "valid": true
        },
        {
          "id": "w0045.a2",
          "text": "牵涉",
          "valid": false
        },
        {
          "id": "w0045.a3",
          "text": "跋山涉水",
          "valid": false
        },
        {
          "id": "w0045.a4",
          "text": "涉猎",
          "valid": false
        },
        {
          "id": "w0045.a5",
          "text": "渡水，趟水",
          "valid": true
        }
      ]
    },
    {
      "id": "w0046",
      "word": "是",
      "senses": [
        {
          "id": "w0046.a1",
          "text": "这、这些",
          "valid": true
        },
        {
          "id": "w0046.a2",
          "text": "正确",
          "valid": false
        },
        {
          "id": "w0046.a3",
          "text": "判断动词",
          "valid": false
        },
        {
          "id": "w0046.a4",
          "text": "认为……对",
          "valid": false
        },
        {
          "id": "w0046.a5",
          "text": "这，这样",
          "valid": true
        },
        {
          "id": "w0046.a6",
          "text": "正确，对",
          "valid": true
        }
      ]
    },
    {
      "id": "w0047",
      "word": "书",
      "senses": [
        {
          "id": "w0047.a1",
          "text": "信",
          "valid": true
        },
        {
          "id": "w0047.a2",
          "text": "写字、书写",
          "valid": false
        },
        {
          "id": "w0047.a3",
          "text": "书籍",
          "valid": false
        },
        {
          "id": "w0047.a4",
          "text": "文书",
          "valid": false
        },
        {
          "id": "w0047.a5",
          "text": "书信",
          "valid": true
        },
        {
          "id": "w0047.a6",
          "text": "书写，记载",
          "valid": true
        }
      ]
    },
    {
      "id": "w0048",
      "word": "数",
      "senses": [
        {
          "id": "w0048.a1",
          "text": "屡次、多次",
          "valid": true
        },
        {
          "id": "w0048.a2",
          "text": "数目",
          "valid": false
        },
        {
          "id": "w0048.a3",
          "text": "列举",
          "valid": false
        },
        {
          "id": "w0048.a4",
          "text": "计算",
          "valid": false
        },
        {
          "id": "w0048.a5",
          "text": "数目，数量",
          "valid": true
        },
        {
          "id": "w0048.a6",
          "text": "屡次",
          "valid": true
        }
      ]
    },
    {
      "id": "w0049",
      "word": "率",
      "senses": [
        {
          "id": "w0049.a1",
          "text": "全都、一概",
          "valid": true
        },
        {
          "id": "w0049.a2",
          "text": "轻率、急忙",
          "valid": true
        },
        {
          "id": "w0049.a3",
          "text": "率领",
          "valid": false
        },
        {
          "id": "w0049.a4",
          "text": "比例",
          "valid": false
        },
        {
          "id": "w0049.a5",
          "text": "率先",
          "valid": false
        },
        {
          "id": "w0049.a6",
          "text": "直率",
          "valid": false
        },
        {
          "id": "w0049.a7",
          "text": "大概",
          "valid": false
        },
        {
          "id": "w0049.a8",
          "text": "率领，带领",
          "valid": true
        }
      ]
    },
    {
      "id": "w0050",
      "word": "相",
      "senses": [
        {
          "id": "w0050.a1",
          "text": "互相",
          "valid": true
        },
        {
          "id": "w0050.a2",
          "text": "相貌",
          "valid": false
        },
        {
          "id": "w0050.a3",
          "text": "偏指一方（我/你/他）",
          "valid": false
        },
        {
          "id": "w0050.a4",
          "text": "辅助",
          "valid": false
        },
        {
          "id": "w0050.a5",
          "text": "丞相，辅佐",
          "valid": true
        }
      ]
    },
    {
      "id": "w0051",
      "word": "行",
      "senses": [
        {
          "id": "w0051.a1",
          "text": "行为、作为",
          "valid": true
        },
        {
          "id": "w0051.a2",
          "text": "行走",
          "valid": true
        },
        {
          "id": "w0051.a3",
          "text": "品行",
          "valid": false
        },
        {
          "id": "w0051.a4",
          "text": "行列",
          "valid": false
        },
        {
          "id": "w0051.a5",
          "text": "品行，德行",
          "valid": true
        }
      ]
    },
    {
      "id": "w0052",
      "word": "遗",
      "senses": [
        {
          "id": "w0052.a1",
          "text": "遗漏、放弃",
          "valid": true
        },
        {
          "id": "w0052.a2",
          "text": "赠送、送给",
          "valid": true
        },
        {
          "id": "w0052.a3",
          "text": "遗留、留下",
          "valid": true
        },
        {
          "id": "w0052.a4",
          "text": "遗留",
          "valid": false
        },
        {
          "id": "w0052.a5",
          "text": "遗物",
          "valid": false
        },
        {
          "id": "w0052.a6",
          "text": "赠送",
          "valid": false
        },
        {
          "id": "w0052.a7",
          "text": "遗弃",
          "valid": false
        },
        {
          "id": "w0052.a8",
          "text": "遗失",
          "valid": false
        }
      ]
    },
    {
      "id": "w0053",
      "word": "贻",
      "senses": [
        {
          "id": "w0053.a1",
          "text": "赠送",
          "valid": true
        },
        {
          "id": "w0053.a2",
          "text": "留下",
          "valid": false
        },
        {
          "id": "w0053.a3",
          "text": "遗留",
          "valid": false
        },
        {
          "id": "w0053.a4",
          "text": "贻误",
          "valid": false
        },
        {
          "id": "w0053.a5",
          "text": "留给",
          "valid": false
        },
        {
          "id": "w0053.a6",
          "text": "贻害",
          "valid": false
        },
        {
          "id": "w0053.a7",
          "text": "留下，招致",
          "valid": true
        }
      ]
    },
    {
      "id": "w0054",
      "word": "易",
      "senses": [
        {
          "id": "w0054.a1",
          "text": "交换",
          "valid": true
        },
        {
          "id": "w0054.a2",
          "text": "改变",
          "valid": false
        },
        {
          "id": "w0054.a3",
          "text": "容易",
          "valid": true
        },
        {
          "id": "w0054.a4",
          "text": "轻视",
          "valid": false
        }
      ]
    },
    {
      "id": "w0055",
      "word": "卒",
      "senses": [
        {
          "id": "w0055.a1",
          "text": "终于、最终",
          "valid": true
        },
        {
          "id": "w0055.a2",
          "text": "死亡",
          "valid": false
        },
        {
          "id": "w0055.a3",
          "text": "士兵",
          "valid": true
        },
        {
          "id": "w0055.a4",
          "text": "仓促",
          "valid": false
        }
      ]
    },
    {
      "id": "w0056",
      "word": "左",
      "senses": [
        {
          "id": "w0056.a1",
          "text": "降职、贬官",
          "valid": true
        },
        {
          "id": "w0056.a2",
          "text": "佐助",
          "valid": false
        },
        {
          "id": "w0056.a3",
          "text": "左边（方位）",
          "valid": false
        },
        {
          "id": "w0056.a4",
          "text": "卑下",
          "valid": false
        },
        {
          "id": "w0056.a5",
          "text": "左边",
          "valid": true
        }
      ]
    },
    {
      "id": "w0057",
      "word": "去",
      "senses": [
        {
          "id": "w0057.a1",
          "text": "离开",
          "valid": true
        },
        {
          "id": "w0057.a2",
          "text": "过去的",
          "valid": true
        },
        {
          "id": "w0057.a3",
          "text": "除去",
          "valid": false
        },
        {
          "id": "w0057.a4",
          "text": "距离",
          "valid": true
        },
        {
          "id": "w0057.a5",
          "text": "前往",
          "valid": false
        },
        {
          "id": "w0057.a6",
          "text": "去除",
          "valid": false
        }
      ]
    },
    {
      "id": "w0058",
      "word": "走",
      "senses": [
        {
          "id": "w0058.a1",
          "text": "跑、疾行",
          "valid": true
        },
        {
          "id": "w0058.a2",
          "text": "使……逃跑",
          "valid": true
        },
        {
          "id": "w0058.a3",
          "text": "趋向、延伸",
          "valid": true
        },
        {
          "id": "w0058.a4",
          "text": "逃跑",
          "valid": false
        },
        {
          "id": "w0058.a5",
          "text": "趋向",
          "valid": false
        },
        {
          "id": "w0058.a6",
          "text": "行走",
          "valid": false
        },
        {
          "id": "w0058.a7",
          "text": "离开",
          "valid": false
        },
        {
          "id": "w0058.a8",
          "text": "跑",
          "valid": false
        },
        {
          "id": "w0058.a9",
          "text": "走开",
          "valid": false
        },
        {
          "id": "w0058.a10",
          "text": "跑，奔跑",
          "valid": true
        },
        {
          "id": "w0058.a11",
          "text": "趋向，奔向",
          "valid": true
        }
      ]
    },
    {
      "id": "w0059",
      "word": "恨",
      "senses": [
        {
          "id": "w0059.a1",
          "text": "遗憾、可惜",
          "valid": true
        },
        {
          "id": "w0059.a2",
          "text": "遗憾、悔恨",
          "valid": true
        },
        {
          "id": "w0059.a3",
          "text": "怨恨",
          "valid": false
        },
        {
          "id": "w0059.a4",
          "text": "悔恨",
          "valid": false
        },
        {
          "id": "w0059.a5",
          "text": "仇恨",
          "valid": false
        },
        {
          "id": "w0059.a6",
          "text": "憎恨",
          "valid": false
        },
        {
          "id": "w0059.a7",
          "text": "遗憾",
          "valid": true
        },
        {
          "id": "w0059.a8",
          "text": "怨恨，仇恨",
          "valid": true
        }
      ]
    },
    {
      "id": "w0060",
      "word": "穷",
      "senses": [
        {
          "id": "w0060.a1",
          "text": "困厄、不得志",
          "valid": true
        },
        {
          "id": "w0060.a2",
          "text": "贫穷",
          "valid": false
        },
        {
          "id": "w0060.a3",
          "text": "穷尽",
          "valid": false
        },
        {
          "id": "w0060.a4",
          "text": "尽头",
          "valid": false
        },
        {
          "id": "w0060.a5",
          "text": "穷尽，走完",
          "valid": true
        }
      ]
    },
    {
      "id": "w0061",
      "word": "汤",
      "senses": [
        {
          "id": "w0061.a1",
          "text": "热水、沸水",
          "valid": true
        },
        {
          "id": "w0061.a2",
          "text": "温泉",
          "valid": false
        },
        {
          "id": "w0061.a3",
          "text": "菜汤",
          "valid": false
        },
        {
          "id": "w0061.a4",
          "text": "汤药",
          "valid": true
        },
        {
          "id": "w0061.a5",
          "text": "热水",
          "valid": true
        }
      ]
    },
    {
      "id": "w0062",
      "word": "涕",
      "senses": [
        {
          "id": "w0062.a1",
          "text": "眼泪",
          "valid": true
        },
        {
          "id": "w0062.a2",
          "text": "鼻涕",
          "valid": false
        },
        {
          "id": "w0062.a3",
          "text": "哭泣",
          "valid": false
        },
        {
          "id": "w0062.a4",
          "text": "叹息",
          "valid": false
        },
        {
          "id": "w0062.a5",
          "text": "流泪，哭泣",
          "valid": true
        }
      ]
    },
    {
      "id": "w0063",
      "word": "劝",
      "senses": [
        {
          "id": "w0063.a1",
          "text": "鼓励、勉励",
          "valid": true
        },
        {
          "id": "w0063.a2",
          "text": "劝说、规劝",
          "valid": false
        },
        {
          "id": "w0063.a3",
          "text": "劝告",
          "valid": false
        },
        {
          "id": "w0063.a4",
          "text": "劝阻",
          "valid": false
        },
        {
          "id": "w0063.a5",
          "text": "勉励，鼓励",
          "valid": true
        },
        {
          "id": "w0063.a6",
          "text": "劝说",
          "valid": true
        }
      ]
    },
    {
      "id": "w0064",
      "word": "细说",
      "senses": [
        {
          "id": "w0064.a1",
          "text": "小人的谗言",
          "valid": true
        },
        {
          "id": "w0064.a2",
          "text": "细致的说明",
          "valid": false
        },
        {
          "id": "w0064.a3",
          "text": "详细地说",
          "valid": false
        },
        {
          "id": "w0064.a4",
          "text": "琐碎的话",
          "valid": false
        }
      ]
    },
    {
      "id": "w0065",
      "word": "行李",
      "senses": [
        {
          "id": "w0065.a1",
          "text": "外交使者",
          "valid": true
        },
        {
          "id": "w0065.a2",
          "text": "旅人",
          "valid": false
        },
        {
          "id": "w0065.a3",
          "text": "出行携带的包裹",
          "valid": false
        },
        {
          "id": "w0065.a4",
          "text": "行装",
          "valid": false
        },
        {
          "id": "w0065.a5",
          "text": "旅客",
          "valid": false
        },
        {
          "id": "w0065.a6",
          "text": "出行带的包裹",
          "valid": false
        }
      ]
    },
    {
      "id": "w0066",
      "word": "非常",
      "senses": [
        {
          "id": "w0066.a1",
          "text": "意外的变故",
          "valid": true
        },
        {
          "id": "w0066.a2",
          "text": "十分、很",
          "valid": false
        },
        {
          "id": "w0066.a3",
          "text": "特别",
          "valid": false
        },
        {
          "id": "w0066.a4",
          "text": "不平常的",
          "valid": false
        }
      ]
    },
    {
      "id": "w0067",
      "word": "山东",
      "senses": [
        {
          "id": "w0067.a1",
          "text": "崤山以东",
          "valid": true
        },
        {
          "id": "w0067.a2",
          "text": "太行山以东",
          "valid": false
        },
        {
          "id": "w0067.a3",
          "text": "华山以东",
          "valid": false
        },
        {
          "id": "w0067.a4",
          "text": "今山东省",
          "valid": false
        }
      ]
    },
    {
      "id": "w0068",
      "word": "学者",
      "senses": [
        {
          "id": "w0068.a1",
          "text": "求学的人",
          "valid": true
        },
        {
          "id": "w0068.a2",
          "text": "老师",
          "valid": false
        },
        {
          "id": "w0068.a3",
          "text": "有学问的专家",
          "valid": false
        },
        {
          "id": "w0068.a4",
          "text": "学术流派",
          "valid": false
        }
      ]
    },
    {
      "id": "w0069",
      "word": "美人",
      "senses": [
        {
          "id": "w0069.a1",
          "text": "所思慕的贤君／理想",
          "valid": true
        },
        {
          "id": "w0069.a2",
          "text": "妻子",
          "valid": false
        },
        {
          "id": "w0069.a3",
          "text": "美貌女子",
          "valid": false
        },
        {
          "id": "w0069.a4",
          "text": "歌女",
          "valid": false
        }
      ]
    },
    {
      "id": "w0070",
      "word": "告诉",
      "senses": [
        {
          "id": "w0070.a1",
          "text": "申诉（苦衷）",
          "valid": true
        },
        {
          "id": "w0070.a2",
          "text": "告知",
          "valid": false
        },
        {
          "id": "w0070.a3",
          "text": "说给别人听",
          "valid": false
        },
        {
          "id": "w0070.a4",
          "text": "控告",
          "valid": false
        }
      ]
    },
    {
      "id": "w0071",
      "word": "妻子",
      "senses": [
        {
          "id": "w0071.a1",
          "text": "妻子儿女",
          "valid": true
        },
        {
          "id": "w0071.a2",
          "text": "男子的配偶",
          "valid": false
        },
        {
          "id": "w0071.a3",
          "text": "妻妾",
          "valid": false
        },
        {
          "id": "w0071.a4",
          "text": "家中女眷",
          "valid": false
        }
      ]
    },
    {
      "id": "w0072",
      "word": "绝境",
      "senses": [
        {
          "id": "w0072.a1",
          "text": "与世隔绝之地",
          "valid": true
        },
        {
          "id": "w0072.a2",
          "text": "没有出路的困境",
          "valid": false
        },
        {
          "id": "w0072.a3",
          "text": "险要之地",
          "valid": false
        },
        {
          "id": "w0072.a4",
          "text": "风景绝佳处",
          "valid": false
        }
      ]
    },
    {
      "id": "w0073",
      "word": "交通",
      "senses": [
        {
          "id": "w0073.a1",
          "text": "交错相通",
          "valid": true
        },
        {
          "id": "w0073.a2",
          "text": "运输与邮电事业",
          "valid": false
        },
        {
          "id": "w0073.a3",
          "text": "交往、沟通",
          "valid": false
        },
        {
          "id": "w0073.a4",
          "text": "道路桥梁",
          "valid": false
        }
      ]
    },
    {
      "id": "w0074",
      "word": "无论",
      "senses": [
        {
          "id": "w0074.a1",
          "text": "更不必说",
          "valid": true
        },
        {
          "id": "w0074.a2",
          "text": "没有理由",
          "valid": false
        },
        {
          "id": "w0074.a3",
          "text": "无须",
          "valid": false
        },
        {
          "id": "w0074.a4",
          "text": "不管、不论",
          "valid": false
        }
      ]
    },
    {
      "id": "w0075",
      "word": "牺牲",
      "senses": [
        {
          "id": "w0075.a1",
          "text": "祭祀用的猪牛羊等牲畜",
          "valid": true
        },
        {
          "id": "w0075.a2",
          "text": "为正义舍弃生命",
          "valid": false
        },
        {
          "id": "w0075.a3",
          "text": "奉献",
          "valid": false
        },
        {
          "id": "w0075.a4",
          "text": "放弃利益",
          "valid": false
        }
      ]
    },
    {
      "id": "w0076",
      "word": "卑鄙",
      "senses": [
        {
          "id": "w0076.a1",
          "text": "身份低微、见识短浅",
          "valid": true
        },
        {
          "id": "w0076.a2",
          "text": "卑微地鄙视",
          "valid": false
        },
        {
          "id": "w0076.a3",
          "text": "地位低下",
          "valid": false
        },
        {
          "id": "w0076.a4",
          "text": "品行恶劣",
          "valid": false
        }
      ]
    },
    {
      "id": "w0077",
      "word": "开张",
      "senses": [
        {
          "id": "w0077.a1",
          "text": "扩大",
          "valid": true
        },
        {
          "id": "w0077.a2",
          "text": "张开、铺开",
          "valid": false
        },
        {
          "id": "w0077.a3",
          "text": "开创",
          "valid": false
        },
        {
          "id": "w0077.a4",
          "text": "店铺开始营业",
          "valid": false
        }
      ]
    },
    {
      "id": "w0078",
      "word": "亲戚",
      "senses": [
        {
          "id": "w0078.a1",
          "text": "父母兄弟等亲人",
          "valid": true
        },
        {
          "id": "w0078.a2",
          "text": "旁系亲属",
          "valid": false
        },
        {
          "id": "w0078.a3",
          "text": "家属",
          "valid": false
        },
        {
          "id": "w0078.a4",
          "text": "亲戚朋友",
          "valid": false
        }
      ]
    },
    {
      "id": "w0079",
      "word": "倍",
      "senses": [
        {
          "id": "w0079.a1",
          "text": "通「背」，背叛",
          "valid": true
        },
        {
          "id": "w0079.a2",
          "text": "通「倍」，加倍",
          "valid": false
        },
        {
          "id": "w0079.a3",
          "text": "通「陪」，陪伴",
          "valid": false
        },
        {
          "id": "w0079.a4",
          "text": "通「备」，防备",
          "valid": false
        },
        {
          "id": "w0079.a5",
          "text": "加倍，倍数",
          "valid": true
        }
      ]
    },
    {
      "id": "w0080",
      "word": "内",
      "senses": [
        {
          "id": "w0080.a1",
          "text": "通「纳」，接纳",
          "valid": true
        },
        {
          "id": "w0080.a2",
          "text": "通「纳」，结纳",
          "valid": true
        },
        {
          "id": "w0080.a3",
          "text": "通「内」，里面",
          "valid": false
        },
        {
          "id": "w0080.a4",
          "text": "通「汭」，水边",
          "valid": false
        },
        {
          "id": "w0080.a5",
          "text": "通「退」，退却",
          "valid": false
        },
        {
          "id": "w0080.a6",
          "text": "内部",
          "valid": false
        },
        {
          "id": "w0080.a7",
          "text": "内心",
          "valid": false
        },
        {
          "id": "w0080.a8",
          "text": "在内",
          "valid": false
        },
        {
          "id": "w0080.a9",
          "text": "接纳",
          "valid": false
        },
        {
          "id": "w0080.a10",
          "text": "内部，里面",
          "valid": true
        }
      ]
    },
    {
      "id": "w0081",
      "word": "要",
      "senses": [
        {
          "id": "w0081.a1",
          "text": "通「邀」，邀请",
          "valid": true
        },
        {
          "id": "w0081.a2",
          "text": "求取",
          "valid": true
        },
        {
          "id": "w0081.a3",
          "text": "通「约」，约定",
          "valid": false
        },
        {
          "id": "w0081.a4",
          "text": "通「要」，要求",
          "valid": false
        },
        {
          "id": "w0081.a5",
          "text": "通「腰」，腰间",
          "valid": false
        },
        {
          "id": "w0081.a6",
          "text": "重要",
          "valid": false
        },
        {
          "id": "w0081.a7",
          "text": "要挟、要求",
          "valid": false
        },
        {
          "id": "w0081.a8",
          "text": "邀请",
          "valid": false
        },
        {
          "id": "w0081.a9",
          "text": "重要，险要",
          "valid": true
        }
      ]
    },
    {
      "id": "w0082",
      "word": "蚤",
      "senses": [
        {
          "id": "w0082.a1",
          "text": "通「早」，及早",
          "valid": true
        },
        {
          "id": "w0082.a2",
          "text": "通「爪」，爪牙",
          "valid": false
        },
        {
          "id": "w0082.a3",
          "text": "通「澡」，洗",
          "valid": false
        },
        {
          "id": "w0082.a4",
          "text": "通「搔」，抓",
          "valid": false
        }
      ]
    },
    {
      "id": "w0083",
      "word": "郤",
      "senses": [
        {
          "id": "w0083.a1",
          "text": "通「隙」，隔阂",
          "valid": true
        },
        {
          "id": "w0083.a2",
          "text": "通「郗」，姓氏",
          "valid": false
        },
        {
          "id": "w0083.a3",
          "text": "通「却」，退却",
          "valid": false
        },
        {
          "id": "w0083.a4",
          "text": "通「细」，细小",
          "valid": false
        }
      ]
    },
    {
      "id": "w0084",
      "word": "不",
      "senses": [
        {
          "id": "w0084.a1",
          "text": "通「否」，不从师",
          "valid": true
        },
        {
          "id": "w0084.a2",
          "text": "就是「不」",
          "valid": false
        },
        {
          "id": "w0084.a3",
          "text": "通「布」，散布",
          "valid": false
        },
        {
          "id": "w0084.a4",
          "text": "通「丕」，大",
          "valid": false
        }
      ]
    },
    {
      "id": "w0085",
      "word": "知",
      "senses": [
        {
          "id": "w0085.a1",
          "text": "通「智」，智慧",
          "valid": true
        },
        {
          "id": "w0085.a2",
          "text": "知道、懂得",
          "valid": true
        },
        {
          "id": "w0085.a3",
          "text": "通「执」，执守",
          "valid": false
        },
        {
          "id": "w0085.a4",
          "text": "通「知」，知道",
          "valid": false
        },
        {
          "id": "w0085.a5",
          "text": "通「至」，极",
          "valid": false
        },
        {
          "id": "w0085.a6",
          "text": "通「智」",
          "valid": false
        },
        {
          "id": "w0085.a7",
          "text": "知觉",
          "valid": false
        },
        {
          "id": "w0085.a8",
          "text": "知识",
          "valid": false
        },
        {
          "id": "w0085.a9",
          "text": "主持，掌管",
          "valid": true
        }
      ]
    },
    {
      "id": "w0086",
      "word": "生",
      "senses": [
        {
          "id": "w0086.a1",
          "text": "通「性」，资质、禀赋",
          "valid": true
        },
        {
          "id": "w0086.a2",
          "text": "就是「出生」",
          "valid": false
        },
        {
          "id": "w0086.a3",
          "text": "通「升」，上升",
          "valid": false
        },
        {
          "id": "w0086.a4",
          "text": "通「姓」，姓氏",
          "valid": false
        }
      ]
    },
    {
      "id": "w0087",
      "word": "有",
      "senses": [
        {
          "id": "w0087.a1",
          "text": "通「又」",
          "valid": true
        },
        {
          "id": "w0087.a2",
          "text": "通「友」",
          "valid": false
        },
        {
          "id": "w0087.a3",
          "text": "通「右」",
          "valid": false
        },
        {
          "id": "w0087.a4",
          "text": "就是「拥有」",
          "valid": false
        }
      ]
    },
    {
      "id": "w0088",
      "word": "冯",
      "senses": [
        {
          "id": "w0088.a1",
          "text": "通「凭」，乘、依托",
          "valid": true
        },
        {
          "id": "w0088.a2",
          "text": "通「风」，风",
          "valid": false
        },
        {
          "id": "w0088.a3",
          "text": "通「逢」，遇到",
          "valid": false
        },
        {
          "id": "w0088.a4",
          "text": "通「朋」，朋友",
          "valid": false
        }
      ]
    },
    {
      "id": "w0089",
      "word": "缪",
      "senses": [
        {
          "id": "w0089.a1",
          "text": "通「缭」，盘绕",
          "valid": true
        },
        {
          "id": "w0089.a2",
          "text": "通「穆」，肃穆",
          "valid": false
        },
        {
          "id": "w0089.a3",
          "text": "通「绸」，绸缎",
          "valid": false
        },
        {
          "id": "w0089.a4",
          "text": "通「谬」，错误",
          "valid": false
        }
      ]
    },
    {
      "id": "w0090",
      "word": "共",
      "senses": [
        {
          "id": "w0090.a1",
          "text": "通「供」，供给",
          "valid": true
        },
        {
          "id": "w0090.a2",
          "text": "通「恭」，恭敬",
          "valid": false
        },
        {
          "id": "w0090.a3",
          "text": "通「拱」，拱手",
          "valid": false
        },
        {
          "id": "w0090.a4",
          "text": "通「共」，共同",
          "valid": false
        }
      ]
    },
    {
      "id": "w0091",
      "word": "孰",
      "senses": [
        {
          "id": "w0091.a1",
          "text": "通「熟」，仔细",
          "valid": true
        },
        {
          "id": "w0091.a2",
          "text": "谁、哪一个",
          "valid": true
        },
        {
          "id": "w0091.a3",
          "text": "通「塾」，学堂",
          "valid": false
        },
        {
          "id": "w0091.a4",
          "text": "就是「谁」",
          "valid": false
        },
        {
          "id": "w0091.a5",
          "text": "通「谁」，哪一位",
          "valid": false
        },
        {
          "id": "w0091.a6",
          "text": "熟悉",
          "valid": false
        },
        {
          "id": "w0091.a7",
          "text": "什么",
          "valid": false
        },
        {
          "id": "w0091.a8",
          "text": "仔细",
          "valid": false
        }
      ]
    },
    {
      "id": "w0092",
      "word": "闵",
      "senses": [
        {
          "id": "w0092.a1",
          "text": "通「悯」，可忧患的事",
          "valid": true
        },
        {
          "id": "w0092.a2",
          "text": "通「门」，家门",
          "valid": false
        },
        {
          "id": "w0092.a3",
          "text": "通「闽」，地名",
          "valid": false
        },
        {
          "id": "w0092.a4",
          "text": "通「敏」，聪敏",
          "valid": false
        }
      ]
    },
    {
      "id": "w0093",
      "word": "说",
      "senses": [
        {
          "id": "w0093.a1",
          "text": "通「悦」，高兴",
          "valid": true
        },
        {
          "id": "w0093.a2",
          "text": "游说、劝说",
          "valid": true
        },
        {
          "id": "w0093.a3",
          "text": "通「税」，赋税",
          "valid": false
        },
        {
          "id": "w0093.a4",
          "text": "通「脱」，脱离",
          "valid": false
        },
        {
          "id": "w0093.a5",
          "text": "就是「说话」",
          "valid": false
        },
        {
          "id": "w0093.a6",
          "text": "通「悦」",
          "valid": false
        },
        {
          "id": "w0093.a7",
          "text": "学说",
          "valid": false
        },
        {
          "id": "w0093.a8",
          "text": "说话",
          "valid": false
        },
        {
          "id": "w0093.a9",
          "text": "劝说",
          "valid": false
        },
        {
          "id": "w0093.a10",
          "text": "讲，诉说",
          "valid": true
        }
      ]
    },
    {
      "id": "w0094",
      "word": "反",
      "senses": [
        {
          "id": "w0094.a1",
          "text": "通「返」，返回",
          "valid": true
        },
        {
          "id": "w0094.a2",
          "text": "就是「反对」",
          "valid": false
        },
        {
          "id": "w0094.a3",
          "text": "通「贩」，买卖",
          "valid": false
        },
        {
          "id": "w0094.a4",
          "text": "通「翻」，翻转",
          "valid": false
        },
        {
          "id": "w0094.a5",
          "text": "反对",
          "valid": false
        },
        {
          "id": "w0094.a6",
          "text": "反复",
          "valid": false
        },
        {
          "id": "w0094.a7",
          "text": "反而",
          "valid": false
        }
      ]
    },
    {
      "id": "w0095",
      "word": "辩",
      "senses": [
        {
          "id": "w0095.a1",
          "text": "通「辨」，区别",
          "valid": true
        },
        {
          "id": "w0095.a2",
          "text": "通「变」，变化",
          "valid": false
        },
        {
          "id": "w0095.a3",
          "text": "就是「辩论」",
          "valid": false
        },
        {
          "id": "w0095.a4",
          "text": "通「便」，方便",
          "valid": false
        }
      ]
    },
    {
      "id": "w0096",
      "word": "距",
      "senses": [
        {
          "id": "w0096.a1",
          "text": "通「拒」，把守、抗拒",
          "valid": true
        },
        {
          "id": "w0096.a2",
          "text": "通「举」，举起",
          "valid": false
        },
        {
          "id": "w0096.a3",
          "text": "通「剧」，剧烈",
          "valid": false
        },
        {
          "id": "w0096.a4",
          "text": "就是「距离」",
          "valid": false
        }
      ]
    },
    {
      "id": "w0097",
      "word": "坐",
      "senses": [
        {
          "id": "w0097.a1",
          "text": "通「座」，座位",
          "valid": true
        },
        {
          "id": "w0097.a2",
          "text": "连坐、治罪",
          "valid": true
        },
        {
          "id": "w0097.a3",
          "text": "通「作」，制作",
          "valid": false
        },
        {
          "id": "w0097.a4",
          "text": "就是「坐下」",
          "valid": false
        },
        {
          "id": "w0097.a5",
          "text": "通「唑」，罪名",
          "valid": false
        },
        {
          "id": "w0097.a6",
          "text": "坐下",
          "valid": true
        },
        {
          "id": "w0097.a7",
          "text": "因为",
          "valid": false
        },
        {
          "id": "w0097.a8",
          "text": "座位",
          "valid": false
        },
        {
          "id": "w0097.a9",
          "text": "坐等",
          "valid": false
        },
        {
          "id": "w0097.a10",
          "text": "因为，因……而犯罪",
          "valid": true
        }
      ]
    },
    {
      "id": "w0098",
      "word": "庭",
      "senses": [
        {
          "id": "w0098.a1",
          "text": "通「廷」，朝廷",
          "valid": true
        },
        {
          "id": "w0098.a2",
          "text": "通「庭」，庭院",
          "valid": false
        },
        {
          "id": "w0098.a3",
          "text": "通「听」，听从",
          "valid": false
        },
        {
          "id": "w0098.a4",
          "text": "通「停」，停止",
          "valid": false
        }
      ]
    },
    {
      "id": "w0099",
      "word": "振",
      "senses": [
        {
          "id": "w0099.a1",
          "text": "通「震」，震慑",
          "valid": true
        },
        {
          "id": "w0099.a2",
          "text": "就是「振动」",
          "valid": false
        },
        {
          "id": "w0099.a3",
          "text": "通「赈」，救济",
          "valid": false
        },
        {
          "id": "w0099.a4",
          "text": "通「辰」，星辰",
          "valid": false
        }
      ]
    },
    {
      "id": "w0100",
      "word": "景",
      "senses": [
        {
          "id": "w0100.a1",
          "text": "通「影」，像影子一样",
          "valid": true
        },
        {
          "id": "w0100.a2",
          "text": "大、重",
          "valid": true
        },
        {
          "id": "w0100.a3",
          "text": "通「井」，井田",
          "valid": false
        },
        {
          "id": "w0100.a4",
          "text": "就是「景物」",
          "valid": false
        },
        {
          "id": "w0100.a5",
          "text": "通「惊」，惊动",
          "valid": false
        },
        {
          "id": "w0100.a6",
          "text": "风景",
          "valid": false
        },
        {
          "id": "w0100.a7",
          "text": "日光",
          "valid": false
        },
        {
          "id": "w0100.a8",
          "text": "景仰",
          "valid": false
        }
      ]
    },
    {
      "id": "w0101",
      "word": "王",
      "senses": [
        {
          "id": "w0101.a1",
          "text": "名词作动词，称王",
          "valid": true
        },
        {
          "id": "w0101.a2",
          "text": "称王、行王道",
          "valid": true
        },
        {
          "id": "w0101.a3",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0101.a4",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0101.a5",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0101.a6",
          "text": "大王（尊称）",
          "valid": false
        },
        {
          "id": "w0101.a7",
          "text": "国王",
          "valid": false
        },
        {
          "id": "w0101.a8",
          "text": "王者",
          "valid": false
        },
        {
          "id": "w0101.a9",
          "text": "君主，帝王",
          "valid": true
        },
        {
          "id": "w0101.a10",
          "text": "称王，统治",
          "valid": true
        }
      ]
    },
    {
      "id": "w0102",
      "word": "从",
      "senses": [
        {
          "id": "w0102.a1",
          "text": "使动用法，使…跟从（率领）",
          "valid": true
        },
        {
          "id": "w0102.a2",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0102.a3",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0102.a4",
          "text": "一般动词「跟随」",
          "valid": false
        },
        {
          "id": "w0102.a5",
          "text": "听从，依从",
          "valid": true
        }
      ]
    },
    {
      "id": "w0103",
      "word": "目",
      "senses": [
        {
          "id": "w0103.a1",
          "text": "名词作动词，使眼色",
          "valid": true
        },
        {
          "id": "w0103.a2",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0103.a3",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0103.a4",
          "text": "使动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0104",
      "word": "翼",
      "senses": [
        {
          "id": "w0104.a1",
          "text": "名词作状语，像鸟翼一样",
          "valid": true
        },
        {
          "id": "w0104.a2",
          "text": "名词作动词",
          "valid": false
        },
        {
          "id": "w0104.a3",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0104.a4",
          "text": "使动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0105",
      "word": "军",
      "senses": [
        {
          "id": "w0105.a1",
          "text": "名词作动词，驻军",
          "valid": true
        },
        {
          "id": "w0105.a2",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0105.a3",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0105.a4",
          "text": "一般名词「军队」",
          "valid": false
        }
      ]
    },
    {
      "id": "w0106",
      "word": "鄙",
      "senses": [
        {
          "id": "w0106.a1",
          "text": "名词意动，把…当作边邑",
          "valid": true
        },
        {
          "id": "w0106.a2",
          "text": "目光短浅",
          "valid": true
        },
        {
          "id": "w0106.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0106.a4",
          "text": "一般名词「边邑」",
          "valid": false
        },
        {
          "id": "w0106.a5",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0106.a6",
          "text": "轻视",
          "valid": false
        },
        {
          "id": "w0106.a7",
          "text": "卑鄙",
          "valid": false
        },
        {
          "id": "w0106.a8",
          "text": "边境",
          "valid": false
        }
      ]
    },
    {
      "id": "w0107",
      "word": "朝",
      "senses": [
        {
          "id": "w0107.a1",
          "text": "使动用法，使…朝见",
          "valid": true
        },
        {
          "id": "w0107.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0107.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0107.a4",
          "text": "一般动词「上朝」",
          "valid": false
        },
        {
          "id": "w0107.a5",
          "text": "早晨",
          "valid": true
        },
        {
          "id": "w0107.a6",
          "text": "朝见，上朝",
          "valid": true
        }
      ]
    },
    {
      "id": "w0108",
      "word": "固",
      "senses": [
        {
          "id": "w0108.a1",
          "text": "形容词作名词，险固的地势",
          "valid": true
        },
        {
          "id": "w0108.a2",
          "text": "使……稳固",
          "valid": true
        },
        {
          "id": "w0108.a3",
          "text": "使……巩固",
          "valid": true
        },
        {
          "id": "w0108.a4",
          "text": "形容词作动词",
          "valid": false
        },
        {
          "id": "w0108.a5",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0108.a6",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0108.a7",
          "text": "固然",
          "valid": false
        },
        {
          "id": "w0108.a8",
          "text": "本来",
          "valid": false
        },
        {
          "id": "w0108.a9",
          "text": "坚固",
          "valid": false
        },
        {
          "id": "w0108.a10",
          "text": "本来，原来",
          "valid": true
        }
      ]
    },
    {
      "id": "w0109",
      "word": "亡",
      "senses": [
        {
          "id": "w0109.a1",
          "text": "动词作名词，逃亡的军队",
          "valid": true
        },
        {
          "id": "w0109.a2",
          "text": "通「无」，没有",
          "valid": true
        },
        {
          "id": "w0109.a3",
          "text": "一般动词「灭亡」",
          "valid": false
        },
        {
          "id": "w0109.a4",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0109.a5",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0109.a6",
          "text": "丢失",
          "valid": false
        },
        {
          "id": "w0109.a7",
          "text": "死亡",
          "valid": false
        },
        {
          "id": "w0109.a8",
          "text": "逃亡",
          "valid": false
        },
        {
          "id": "w0109.a9",
          "text": "逃跑",
          "valid": true
        },
        {
          "id": "w0109.a10",
          "text": "灭亡",
          "valid": true
        }
      ]
    },
    {
      "id": "w0110",
      "word": "师",
      "senses": [
        {
          "id": "w0110.a1",
          "text": "名词意动，以…为师",
          "valid": true
        },
        {
          "id": "w0110.a2",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0110.a3",
          "text": "一般名词「老师」",
          "valid": false
        },
        {
          "id": "w0110.a4",
          "text": "使动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0111",
      "word": "善",
      "senses": [
        {
          "id": "w0111.a1",
          "text": "形容词作动词，与…交好",
          "valid": true
        },
        {
          "id": "w0111.a2",
          "text": "通「缮」，擦拭",
          "valid": true
        },
        {
          "id": "w0111.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0111.a4",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0111.a5",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0111.a6",
          "text": "善良",
          "valid": false
        },
        {
          "id": "w0111.a7",
          "text": "擅长",
          "valid": false
        },
        {
          "id": "w0111.a8",
          "text": "好好地",
          "valid": false
        },
        {
          "id": "w0111.a9",
          "text": "好，美好的",
          "valid": true
        },
        {
          "id": "w0111.a10",
          "text": "擅长，善于",
          "valid": true
        }
      ]
    },
    {
      "id": "w0112",
      "word": "舞、泣",
      "senses": [
        {
          "id": "w0112.a1",
          "text": "使动用法，使…起舞／哭泣",
          "valid": true
        },
        {
          "id": "w0112.a2",
          "text": "一般动词",
          "valid": false
        },
        {
          "id": "w0112.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0112.a4",
          "text": "意动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0113",
      "word": "水",
      "senses": [
        {
          "id": "w0113.a1",
          "text": "名词作动词，游泳",
          "valid": true
        },
        {
          "id": "w0113.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0113.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0113.a4",
          "text": "使动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0114",
      "word": "族",
      "senses": [
        {
          "id": "w0114.a1",
          "text": "名词作动词，灭族",
          "valid": true
        },
        {
          "id": "w0114.a2",
          "text": "灭族",
          "valid": true
        },
        {
          "id": "w0114.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0114.a4",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0114.a5",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0114.a6",
          "text": "聚集",
          "valid": false
        },
        {
          "id": "w0114.a7",
          "text": "家族",
          "valid": false
        },
        {
          "id": "w0114.a8",
          "text": "类",
          "valid": false
        },
        {
          "id": "w0114.a9",
          "text": "家族，宗族",
          "valid": true
        }
      ]
    },
    {
      "id": "w0115",
      "word": "兄",
      "senses": [
        {
          "id": "w0115.a1",
          "text": "名词作状语，像对待兄长一样",
          "valid": true
        },
        {
          "id": "w0115.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0115.a3",
          "text": "名词作动词，做兄长",
          "valid": false
        },
        {
          "id": "w0115.a4",
          "text": "使动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0116",
      "word": "夜",
      "senses": [
        {
          "id": "w0116.a1",
          "text": "名词作状语，在夜里",
          "valid": true
        },
        {
          "id": "w0116.a2",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0116.a3",
          "text": "名词作动词",
          "valid": false
        },
        {
          "id": "w0116.a4",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0116.a5",
          "text": "动词",
          "valid": false
        },
        {
          "id": "w0116.a6",
          "text": "形容词",
          "valid": false
        },
        {
          "id": "w0116.a7",
          "text": "名词，夜晚",
          "valid": false
        }
      ]
    },
    {
      "id": "w0117",
      "word": "籍",
      "senses": [
        {
          "id": "w0117.a1",
          "text": "名词作动词，登记",
          "valid": true
        },
        {
          "id": "w0117.a2",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0117.a3",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0117.a4",
          "text": "意动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0118",
      "word": "刑",
      "senses": [
        {
          "id": "w0118.a1",
          "text": "名词作动词，处罚、施刑",
          "valid": true
        },
        {
          "id": "w0118.a2",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0118.a3",
          "text": "名词作状语",
          "valid": false
        },
        {
          "id": "w0118.a4",
          "text": "意动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0119",
      "word": "活",
      "senses": [
        {
          "id": "w0119.a1",
          "text": "使动用法，使……活下来",
          "valid": true
        },
        {
          "id": "w0119.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0119.a3",
          "text": "一般动词「活着」",
          "valid": false
        },
        {
          "id": "w0119.a4",
          "text": "名词作动词",
          "valid": false
        }
      ]
    },
    {
      "id": "w0120",
      "word": "小、大",
      "senses": [
        {
          "id": "w0120.a1",
          "text": "形容词作名词，小的方面／大的方面",
          "valid": true
        },
        {
          "id": "w0120.a2",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0120.a3",
          "text": "形容词作动词",
          "valid": false
        },
        {
          "id": "w0120.a4",
          "text": "意动用法",
          "valid": false
        }
      ]
    },
    {
      "id": "w0121",
      "word": "贤",
      "senses": [
        {
          "id": "w0121.a1",
          "text": "形容词作名词，才德、贤能",
          "valid": true
        },
        {
          "id": "w0121.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0121.a3",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0121.a4",
          "text": "形容词作动词",
          "valid": false
        }
      ]
    },
    {
      "id": "w0122",
      "word": "席、包、囊",
      "senses": [
        {
          "id": "w0122.a1",
          "text": "名词作状语，像席子／包裹／口袋一样",
          "valid": true
        },
        {
          "id": "w0122.a2",
          "text": "意动用法",
          "valid": false
        },
        {
          "id": "w0122.a3",
          "text": "使动用法",
          "valid": false
        },
        {
          "id": "w0122.a4",
          "text": "名词作动词",
          "valid": false
        }
      ]
    },
    {
      "id": "w0123",
      "word": "安",
      "senses": [
        {
          "id": "w0123.a1",
          "text": "哪里",
          "valid": true
        },
        {
          "id": "w0123.a2",
          "text": "养、养生",
          "valid": true
        },
        {
          "id": "w0123.a3",
          "text": "安适、安逸",
          "valid": true
        },
        {
          "id": "w0123.a4",
          "text": "安稳",
          "valid": false
        },
        {
          "id": "w0123.a5",
          "text": "安置",
          "valid": false
        },
        {
          "id": "w0123.a6",
          "text": "怎么",
          "valid": false
        },
        {
          "id": "w0123.a7",
          "text": "安全",
          "valid": false
        },
        {
          "id": "w0123.a8",
          "text": "安稳，安定",
          "valid": true
        },
        {
          "id": "w0123.a9",
          "text": "怎么，哪里",
          "valid": true
        }
      ]
    },
    {
      "id": "w0124",
      "word": "被",
      "senses": [
        {
          "id": "w0124.a1",
          "text": "蒙受、覆盖",
          "valid": true
        },
        {
          "id": "w0124.a2",
          "text": "通「披」，披散",
          "valid": true
        },
        {
          "id": "w0124.a3",
          "text": "披散",
          "valid": false
        },
        {
          "id": "w0124.a4",
          "text": "表被动",
          "valid": false
        },
        {
          "id": "w0124.a5",
          "text": "被子",
          "valid": false
        },
        {
          "id": "w0124.a6",
          "text": "遭受",
          "valid": false
        },
        {
          "id": "w0124.a7",
          "text": "覆盖",
          "valid": false
        },
        {
          "id": "w0124.a8",
          "text": "表被动，被",
          "valid": true
        }
      ]
    },
    {
      "id": "w0125",
      "word": "诚",
      "senses": [
        {
          "id": "w0125.a1",
          "text": "实在、确实",
          "valid": true
        },
        {
          "id": "w0125.a2",
          "text": "如果、果真",
          "valid": true
        },
        {
          "id": "w0125.a3",
          "text": "诚信",
          "valid": false
        },
        {
          "id": "w0125.a4",
          "text": "如果",
          "valid": false
        },
        {
          "id": "w0125.a5",
          "text": "诚恳地",
          "valid": false
        },
        {
          "id": "w0125.a6",
          "text": "确实",
          "valid": false
        },
        {
          "id": "w0125.a7",
          "text": "诚实",
          "valid": false
        },
        {
          "id": "w0125.a8",
          "text": "真诚",
          "valid": false
        },
        {
          "id": "w0125.a9",
          "text": "诚心，真诚",
          "valid": true
        },
        {
          "id": "w0125.a10",
          "text": "的确，确实",
          "valid": true
        }
      ]
    },
    {
      "id": "w0126",
      "word": "除",
      "senses": [
        {
          "id": "w0126.a1",
          "text": "台阶",
          "valid": true
        },
        {
          "id": "w0126.a2",
          "text": "授予官职",
          "valid": true
        },
        {
          "id": "w0126.a3",
          "text": "免除",
          "valid": false
        },
        {
          "id": "w0126.a4",
          "text": "清除",
          "valid": false
        },
        {
          "id": "w0126.a5",
          "text": "除去",
          "valid": false
        },
        {
          "id": "w0126.a6",
          "text": "官署",
          "valid": false
        },
        {
          "id": "w0126.a7",
          "text": "除非",
          "valid": false
        },
        {
          "id": "w0126.a8",
          "text": "废除",
          "valid": false
        }
      ]
    },
    {
      "id": "w0127",
      "word": "殆",
      "senses": [
        {
          "id": "w0127.a1",
          "text": "几乎、差不多",
          "valid": true
        },
        {
          "id": "w0127.a2",
          "text": "危险、疑惑",
          "valid": true
        },
        {
          "id": "w0127.a3",
          "text": "大概、恐怕",
          "valid": true
        },
        {
          "id": "w0127.a4",
          "text": "危险",
          "valid": true
        },
        {
          "id": "w0127.a5",
          "text": "大概",
          "valid": false
        },
        {
          "id": "w0127.a6",
          "text": "懈怠",
          "valid": false
        },
        {
          "id": "w0127.a7",
          "text": "通「怠」",
          "valid": false
        },
        {
          "id": "w0127.a8",
          "text": "几乎",
          "valid": false
        },
        {
          "id": "w0127.a9",
          "text": "大概，几乎",
          "valid": true
        }
      ]
    },
    {
      "id": "w0128",
      "word": "当",
      "senses": [
        {
          "id": "w0128.a1",
          "text": "对等、抵挡",
          "valid": true
        },
        {
          "id": "w0128.a2",
          "text": "在（某处）",
          "valid": true
        },
        {
          "id": "w0128.a3",
          "text": "通「尝」，试",
          "valid": true
        },
        {
          "id": "w0128.a4",
          "text": "抵、相抵",
          "valid": true
        },
        {
          "id": "w0128.a5",
          "text": "把守、抵挡",
          "valid": true
        },
        {
          "id": "w0128.a6",
          "text": "应当",
          "valid": false
        },
        {
          "id": "w0128.a7",
          "text": "主持",
          "valid": false
        },
        {
          "id": "w0128.a8",
          "text": "面对",
          "valid": false
        },
        {
          "id": "w0128.a9",
          "text": "抵挡",
          "valid": false
        },
        {
          "id": "w0128.a10",
          "text": "相当",
          "valid": false
        },
        {
          "id": "w0128.a11",
          "text": "当作",
          "valid": false
        },
        {
          "id": "w0128.a12",
          "text": "面对，对着",
          "valid": true
        },
        {
          "id": "w0128.a13",
          "text": "应当，必定",
          "valid": true
        }
      ]
    },
    {
      "id": "w0129",
      "word": "假",
      "senses": [
        {
          "id": "w0129.a1",
          "text": "借助、凭借",
          "valid": true
        },
        {
          "id": "w0129.a2",
          "text": "假如",
          "valid": false
        },
        {
          "id": "w0129.a3",
          "text": "虚假",
          "valid": false
        },
        {
          "id": "w0129.a4",
          "text": "假期",
          "valid": false
        },
        {
          "id": "w0129.a5",
          "text": "借给",
          "valid": false
        },
        {
          "id": "w0129.a6",
          "text": "假装",
          "valid": true
        },
        {
          "id": "w0129.a7",
          "text": "借",
          "valid": true
        }
      ]
    },
    {
      "id": "w0130",
      "word": "见",
      "senses": [
        {
          "id": "w0130.a1",
          "text": "看见",
          "valid": true
        },
        {
          "id": "w0130.a2",
          "text": "用在动词前，表示对「我」怎么样",
          "valid": true
        },
        {
          "id": "w0130.a3",
          "text": "表被动，被",
          "valid": true
        },
        {
          "id": "w0130.a4",
          "text": "出现",
          "valid": false
        },
        {
          "id": "w0130.a5",
          "text": "表被动",
          "valid": true
        },
        {
          "id": "w0130.a6",
          "text": "拜见",
          "valid": false
        },
        {
          "id": "w0130.a7",
          "text": "见解",
          "valid": false
        },
        {
          "id": "w0130.a8",
          "text": "见识",
          "valid": false
        }
      ]
    },
    {
      "id": "w0131",
      "word": "克",
      "senses": [
        {
          "id": "w0131.a1",
          "text": "能够",
          "valid": true
        },
        {
          "id": "w0131.a2",
          "text": "克制、约束",
          "valid": true
        },
        {
          "id": "w0131.a3",
          "text": "攻克",
          "valid": false
        },
        {
          "id": "w0131.a4",
          "text": "完成",
          "valid": false
        },
        {
          "id": "w0131.a5",
          "text": "克制",
          "valid": false
        },
        {
          "id": "w0131.a6",
          "text": "克服",
          "valid": false
        },
        {
          "id": "w0131.a7",
          "text": "战胜，攻下",
          "valid": true
        }
      ]
    },
    {
      "id": "w0132",
      "word": "可怜",
      "senses": [
        {
          "id": "w0132.a1",
          "text": "可惜",
          "valid": true
        },
        {
          "id": "w0132.a2",
          "text": "可爱、可喜",
          "valid": true
        },
        {
          "id": "w0132.a3",
          "text": "值得怜悯",
          "valid": false
        },
        {
          "id": "w0132.a4",
          "text": "可爱",
          "valid": false
        },
        {
          "id": "w0132.a5",
          "text": "怜爱",
          "valid": false
        },
        {
          "id": "w0132.a6",
          "text": "令人同情",
          "valid": false
        },
        {
          "id": "w0132.a7",
          "text": "可怜兮兮",
          "valid": false
        }
      ]
    },
    {
      "id": "w0133",
      "word": "弥",
      "senses": [
        {
          "id": "w0133.a1",
          "text": "越、更加",
          "valid": true
        },
        {
          "id": "w0133.a2",
          "text": "久远",
          "valid": false
        },
        {
          "id": "w0133.a3",
          "text": "弥补",
          "valid": false
        },
        {
          "id": "w0133.a4",
          "text": "满、遍",
          "valid": false
        },
        {
          "id": "w0133.a5",
          "text": "满，遍及",
          "valid": true
        }
      ]
    },
    {
      "id": "w0134",
      "word": "胜",
      "senses": [
        {
          "id": "w0134.a1",
          "text": "禁得起、承受",
          "valid": true
        },
        {
          "id": "w0134.a2",
          "text": "优美、绝佳",
          "valid": true
        },
        {
          "id": "w0134.a3",
          "text": "优美",
          "valid": false
        },
        {
          "id": "w0134.a4",
          "text": "超过",
          "valid": false
        },
        {
          "id": "w0134.a5",
          "text": "胜利",
          "valid": false
        },
        {
          "id": "w0134.a6",
          "text": "胜过",
          "valid": false
        },
        {
          "id": "w0134.a7",
          "text": "承受",
          "valid": false
        },
        {
          "id": "w0134.a8",
          "text": "胜利，战胜",
          "valid": true
        },
        {
          "id": "w0134.a9",
          "text": "优美的，美好的",
          "valid": true
        }
      ]
    },
    {
      "id": "w0135",
      "word": "识",
      "senses": [
        {
          "id": "w0135.a1",
          "text": "通「志」，记住",
          "valid": true
        },
        {
          "id": "w0135.a2",
          "text": "识别",
          "valid": false
        },
        {
          "id": "w0135.a3",
          "text": "认识",
          "valid": false
        },
        {
          "id": "w0135.a4",
          "text": "知识",
          "valid": false
        },
        {
          "id": "w0135.a5",
          "text": "认识，知道",
          "valid": true
        }
      ]
    },
    {
      "id": "w0136",
      "word": "使",
      "senses": [
        {
          "id": "w0136.a1",
          "text": "假使、假如",
          "valid": true
        },
        {
          "id": "w0136.a2",
          "text": "派遣",
          "valid": true
        },
        {
          "id": "w0136.a3",
          "text": "出使",
          "valid": false
        },
        {
          "id": "w0136.a4",
          "text": "让",
          "valid": false
        },
        {
          "id": "w0136.a5",
          "text": "让，使得",
          "valid": true
        }
      ]
    },
    {
      "id": "w0137",
      "word": "适",
      "senses": [
        {
          "id": "w0137.a1",
          "text": "往、到…去",
          "valid": true
        },
        {
          "id": "w0137.a2",
          "text": "出嫁",
          "valid": false
        },
        {
          "id": "w0137.a3",
          "text": "恰好",
          "valid": false
        },
        {
          "id": "w0137.a4",
          "text": "适合",
          "valid": false
        },
        {
          "id": "w0137.a5",
          "text": "恰好，正巧",
          "valid": true
        }
      ]
    },
    {
      "id": "w0138",
      "word": "素",
      "senses": [
        {
          "id": "w0138.a1",
          "text": "一向、本来",
          "valid": true
        },
        {
          "id": "w0138.a2",
          "text": "一向、平素",
          "valid": true
        },
        {
          "id": "w0138.a3",
          "text": "朴素",
          "valid": false
        },
        {
          "id": "w0138.a4",
          "text": "白色",
          "valid": false
        },
        {
          "id": "w0138.a5",
          "text": "素食",
          "valid": false
        },
        {
          "id": "w0138.a6",
          "text": "素布",
          "valid": false
        },
        {
          "id": "w0138.a7",
          "text": "本来的",
          "valid": false
        },
        {
          "id": "w0138.a8",
          "text": "白色的",
          "valid": true
        },
        {
          "id": "w0138.a9",
          "text": "一向，向来",
          "valid": true
        }
      ]
    },
    {
      "id": "w0139",
      "word": "微",
      "senses": [
        {
          "id": "w0139.a1",
          "text": "如果没有",
          "valid": true
        },
        {
          "id": "w0139.a2",
          "text": "暗中",
          "valid": false
        },
        {
          "id": "w0139.a3",
          "text": "微小",
          "valid": false
        },
        {
          "id": "w0139.a4",
          "text": "衰弱",
          "valid": false
        },
        {
          "id": "w0139.a5",
          "text": "隐微，含蓄",
          "valid": true
        }
      ]
    },
    {
      "id": "w0140",
      "word": "徒",
      "senses": [
        {
          "id": "w0140.a1",
          "text": "只是、仅仅",
          "valid": true
        },
        {
          "id": "w0140.a2",
          "text": "白白地",
          "valid": true
        },
        {
          "id": "w0140.a3",
          "text": "步行",
          "valid": false
        },
        {
          "id": "w0140.a4",
          "text": "门徒",
          "valid": false
        },
        {
          "id": "w0140.a5",
          "text": "只，仅仅",
          "valid": true
        }
      ]
    },
    {
      "id": "w0141",
      "word": "比",
      "senses": [
        {
          "id": "w0141.a1",
          "text": "等到",
          "valid": true
        },
        {
          "id": "w0141.a2",
          "text": "比喻",
          "valid": false
        },
        {
          "id": "w0141.a3",
          "text": "比较",
          "valid": false
        },
        {
          "id": "w0141.a4",
          "text": "邻近",
          "valid": false
        },
        {
          "id": "w0141.a5",
          "text": "并排",
          "valid": false
        },
        {
          "id": "w0141.a6",
          "text": "近似",
          "valid": false
        }
      ]
    },
    {
      "id": "w0142",
      "word": "会",
      "senses": [
        {
          "id": "w0142.a1",
          "text": "恰逢、正赶上",
          "valid": true
        },
        {
          "id": "w0142.a2",
          "text": "适逢、恰巧",
          "valid": true
        },
        {
          "id": "w0142.a3",
          "text": "聚会",
          "valid": false
        },
        {
          "id": "w0142.a4",
          "text": "领会",
          "valid": false
        },
        {
          "id": "w0142.a5",
          "text": "一定",
          "valid": false
        },
        {
          "id": "w0142.a6",
          "text": "会议",
          "valid": false
        }
      ]
    },
    {
      "id": "w0143",
      "word": "及",
      "senses": [
        {
          "id": "w0143.a1",
          "text": "达到、来得及",
          "valid": true
        },
        {
          "id": "w0143.a2",
          "text": "等到",
          "valid": true
        },
        {
          "id": "w0143.a3",
          "text": "以及",
          "valid": false
        },
        {
          "id": "w0143.a4",
          "text": "赶上",
          "valid": false
        },
        {
          "id": "w0143.a5",
          "text": "涉及",
          "valid": false
        },
        {
          "id": "w0143.a6",
          "text": "达到",
          "valid": false
        },
        {
          "id": "w0143.a7",
          "text": "和、与",
          "valid": false
        },
        {
          "id": "w0143.a8",
          "text": "赶上，追上",
          "valid": true
        }
      ]
    },
    {
      "id": "w0144",
      "word": "却",
      "senses": [
        {
          "id": "w0144.a1",
          "text": "使……退却",
          "valid": true
        },
        {
          "id": "w0144.a2",
          "text": "拒绝、使退",
          "valid": true
        },
        {
          "id": "w0144.a3",
          "text": "后退",
          "valid": false
        },
        {
          "id": "w0144.a4",
          "text": "表转折",
          "valid": false
        },
        {
          "id": "w0144.a5",
          "text": "推辞",
          "valid": false
        },
        {
          "id": "w0144.a6",
          "text": "退去",
          "valid": false
        },
        {
          "id": "w0144.a7",
          "text": "却说",
          "valid": false
        },
        {
          "id": "w0144.a8",
          "text": "退却",
          "valid": false
        },
        {
          "id": "w0144.a9",
          "text": "回头",
          "valid": true
        }
      ]
    },
    {
      "id": "w0145",
      "word": "间",
      "senses": [
        {
          "id": "w0145.a1",
          "text": "名词作状语，从小路",
          "valid": true
        },
        {
          "id": "w0145.a2",
          "text": "离间",
          "valid": true
        },
        {
          "id": "w0145.a3",
          "text": "参与",
          "valid": true
        },
        {
          "id": "w0145.a4",
          "text": "空闲",
          "valid": false
        },
        {
          "id": "w0145.a5",
          "text": "中间",
          "valid": false
        },
        {
          "id": "w0145.a6",
          "text": "间谍",
          "valid": false
        },
        {
          "id": "w0145.a7",
          "text": "空隙",
          "valid": false
        },
        {
          "id": "w0145.a8",
          "text": "中间，当中",
          "valid": true
        },
        {
          "id": "w0145.a9",
          "text": "暗中，悄悄地",
          "valid": true
        }
      ]
    },
    {
      "id": "w0146",
      "word": "恶",
      "senses": [
        {
          "id": "w0146.a1",
          "text": "厌恶",
          "valid": true
        },
        {
          "id": "w0146.a2",
          "text": "怎么、哪里",
          "valid": true
        },
        {
          "id": "w0146.a3",
          "text": "凶恶",
          "valid": false
        },
        {
          "id": "w0146.a4",
          "text": "罪恶",
          "valid": false
        },
        {
          "id": "w0146.a5",
          "text": "讨厌，憎恶",
          "valid": true
        }
      ]
    },
    {
      "id": "w0147",
      "word": "质",
      "senses": [
        {
          "id": "w0147.a1",
          "text": "通「贽」，初见时所持的礼物",
          "valid": true
        },
        {
          "id": "w0147.a2",
          "text": "人质",
          "valid": false
        },
        {
          "id": "w0147.a3",
          "text": "质问",
          "valid": false
        },
        {
          "id": "w0147.a4",
          "text": "质地、本质",
          "valid": false
        },
        {
          "id": "w0147.a5",
          "text": "人质，抵押",
          "valid": true
        },
        {
          "id": "w0147.a6",
          "text": "朴实，质朴",
          "valid": true
        }
      ]
    },
    {
      "id": "w0148",
      "word": "贼",
      "senses": [
        {
          "id": "w0148.a1",
          "text": "害人的人、奸贼",
          "valid": true
        },
        {
          "id": "w0148.a2",
          "text": "伤害、残害",
          "valid": true
        },
        {
          "id": "w0148.a3",
          "text": "偷东西的人",
          "valid": false
        },
        {
          "id": "w0148.a4",
          "text": "敌人",
          "valid": false
        },
        {
          "id": "w0148.a5",
          "text": "残害",
          "valid": false
        },
        {
          "id": "w0148.a6",
          "text": "奸贼",
          "valid": false
        },
        {
          "id": "w0148.a7",
          "text": "贼人",
          "valid": false
        },
        {
          "id": "w0148.a8",
          "text": "偷东西",
          "valid": false
        },
        {
          "id": "w0148.a9",
          "text": "偷盗者",
          "valid": false
        },
        {
          "id": "w0148.a10",
          "text": "强盗，盗贼",
          "valid": true
        },
        {
          "id": "w0148.a11",
          "text": "祸害，危害",
          "valid": true
        }
      ]
    },
    {
      "id": "w0149",
      "word": "阳",
      "senses": [
        {
          "id": "w0149.a1",
          "text": "山的南面",
          "valid": true
        },
        {
          "id": "w0149.a2",
          "text": "阳光",
          "valid": false
        },
        {
          "id": "w0149.a3",
          "text": "太阳",
          "valid": false
        },
        {
          "id": "w0149.a4",
          "text": "山的北面",
          "valid": false
        },
        {
          "id": "w0149.a5",
          "text": "表面上，假装",
          "valid": true
        }
      ]
    },
    {
      "id": "w0150",
      "word": "阴",
      "senses": [
        {
          "id": "w0150.a1",
          "text": "山的北面",
          "valid": true
        },
        {
          "id": "w0150.a2",
          "text": "阴天",
          "valid": false
        },
        {
          "id": "w0150.a3",
          "text": "阴影",
          "valid": false
        },
        {
          "id": "w0150.a4",
          "text": "山的南面",
          "valid": false
        },
        {
          "id": "w0150.a5",
          "text": "山的北面，水的南面",
          "valid": true
        },
        {
          "id": "w0150.a6",
          "text": "暗中，暗地里",
          "valid": true
        }
      ]
    },
    {
      "id": "w0151",
      "word": "限",
      "senses": [
        {
          "id": "w0151.a1",
          "text": "界限、门槛",
          "valid": true
        },
        {
          "id": "w0151.a2",
          "text": "期限",
          "valid": false
        },
        {
          "id": "w0151.a3",
          "text": "险阻",
          "valid": false
        },
        {
          "id": "w0151.a4",
          "text": "限制",
          "valid": false
        }
      ]
    },
    {
      "id": "w0152",
      "word": "烛",
      "senses": [
        {
          "id": "w0152.a1",
          "text": "照亮",
          "valid": true
        },
        {
          "id": "w0152.a2",
          "text": "点燃",
          "valid": false
        },
        {
          "id": "w0152.a3",
          "text": "烛光",
          "valid": false
        },
        {
          "id": "w0152.a4",
          "text": "蜡烛",
          "valid": false
        }
      ]
    },
    {
      "id": "w0153",
      "word": "居",
      "senses": [
        {
          "id": "w0153.a1",
          "text": "停留、停驻",
          "valid": true
        },
        {
          "id": "w0153.a2",
          "text": "平时、闲居",
          "valid": true
        },
        {
          "id": "w0153.a3",
          "text": "处在",
          "valid": false
        },
        {
          "id": "w0153.a4",
          "text": "居住",
          "valid": false
        },
        {
          "id": "w0153.a5",
          "text": "占据",
          "valid": false
        },
        {
          "id": "w0153.a6",
          "text": "停留",
          "valid": false
        }
      ]
    },
    {
      "id": "w0154",
      "word": "长",
      "senses": [
        {
          "id": "w0154.a1",
          "text": "年长",
          "valid": true
        },
        {
          "id": "w0154.a2",
          "text": "生长、长高",
          "valid": true
        },
        {
          "id": "w0154.a3",
          "text": "长短的长",
          "valid": false
        },
        {
          "id": "w0154.a4",
          "text": "生长",
          "valid": false
        },
        {
          "id": "w0154.a5",
          "text": "长处",
          "valid": false
        }
      ]
    },
    {
      "id": "w0155",
      "word": "摄",
      "senses": [
        {
          "id": "w0155.a1",
          "text": "夹迫、逼近",
          "valid": true
        },
        {
          "id": "w0155.a2",
          "text": "代理",
          "valid": false
        },
        {
          "id": "w0155.a3",
          "text": "摄取",
          "valid": false
        },
        {
          "id": "w0155.a4",
          "text": "拍摄",
          "valid": false
        }
      ]
    },
    {
      "id": "w0156",
      "word": "与",
      "senses": [
        {
          "id": "w0156.a1",
          "text": "赞成、赞同",
          "valid": true
        },
        {
          "id": "w0156.a2",
          "text": "等待、给予",
          "valid": true
        },
        {
          "id": "w0156.a3",
          "text": "给予",
          "valid": false
        },
        {
          "id": "w0156.a4",
          "text": "和、同",
          "valid": false
        },
        {
          "id": "w0156.a5",
          "text": "参与",
          "valid": false
        },
        {
          "id": "w0156.a6",
          "text": "赞许",
          "valid": false
        }
      ]
    },
    {
      "id": "w0157",
      "word": "作",
      "senses": [
        {
          "id": "w0157.a1",
          "text": "起身、站起来",
          "valid": true
        },
        {
          "id": "w0157.a2",
          "text": "制作",
          "valid": false
        },
        {
          "id": "w0157.a3",
          "text": "发作",
          "valid": false
        },
        {
          "id": "w0157.a4",
          "text": "作为",
          "valid": false
        }
      ]
    },
    {
      "id": "w0158",
      "word": "希",
      "senses": [
        {
          "id": "w0158.a1",
          "text": "通「稀」，稀疏",
          "valid": true
        },
        {
          "id": "w0158.a2",
          "text": "稀少地",
          "valid": false
        },
        {
          "id": "w0158.a3",
          "text": "希望",
          "valid": false
        },
        {
          "id": "w0158.a4",
          "text": "仰慕",
          "valid": false
        }
      ]
    },
    {
      "id": "w0159",
      "word": "隐",
      "senses": [
        {
          "id": "w0159.a1",
          "text": "怜悯、痛惜",
          "valid": true
        },
        {
          "id": "w0159.a2",
          "text": "隐居",
          "valid": false
        },
        {
          "id": "w0159.a3",
          "text": "隐藏",
          "valid": false
        },
        {
          "id": "w0159.a4",
          "text": "隐约",
          "valid": false
        }
      ]
    },
    {
      "id": "w0160",
      "word": "异",
      "senses": [
        {
          "id": "w0160.a1",
          "text": "奇怪、诧异",
          "valid": true
        },
        {
          "id": "w0160.a2",
          "text": "认为……奇异（意动）",
          "valid": true
        },
        {
          "id": "w0160.a3",
          "text": "异心",
          "valid": false
        },
        {
          "id": "w0160.a4",
          "text": "特别",
          "valid": false
        },
        {
          "id": "w0160.a5",
          "text": "不同",
          "valid": false
        },
        {
          "id": "w0160.a6",
          "text": "奇怪",
          "valid": false
        }
      ]
    },
    {
      "id": "w0161",
      "word": "形",
      "senses": [
        {
          "id": "w0161.a1",
          "text": "情形、表现",
          "valid": true
        },
        {
          "id": "w0161.a2",
          "text": "形势、地理",
          "valid": true
        },
        {
          "id": "w0161.a3",
          "text": "形体",
          "valid": false
        },
        {
          "id": "w0161.a4",
          "text": "形容",
          "valid": false
        },
        {
          "id": "w0161.a5",
          "text": "形状",
          "valid": false
        },
        {
          "id": "w0161.a6",
          "text": "形成",
          "valid": false
        }
      ]
    },
    {
      "id": "w0162",
      "word": "挟",
      "senses": [
        {
          "id": "w0162.a1",
          "text": "夹在腋下",
          "valid": true
        },
        {
          "id": "w0162.a2",
          "text": "携带",
          "valid": false
        },
        {
          "id": "w0162.a3",
          "text": "倚仗",
          "valid": false
        },
        {
          "id": "w0162.a4",
          "text": "胁持",
          "valid": false
        }
      ]
    },
    {
      "id": "w0163",
      "word": "权",
      "senses": [
        {
          "id": "w0163.a1",
          "text": "秤锤，称量",
          "valid": true
        },
        {
          "id": "w0163.a2",
          "text": "权力",
          "valid": false
        },
        {
          "id": "w0163.a3",
          "text": "权宜",
          "valid": false
        },
        {
          "id": "w0163.a4",
          "text": "权衡",
          "valid": false
        }
      ]
    },
    {
      "id": "w0164",
      "word": "履",
      "senses": [
        {
          "id": "w0164.a1",
          "text": "踩、踏",
          "valid": true
        },
        {
          "id": "w0164.a2",
          "text": "鞋子",
          "valid": false
        },
        {
          "id": "w0164.a3",
          "text": "履历",
          "valid": false
        },
        {
          "id": "w0164.a4",
          "text": "履行",
          "valid": false
        }
      ]
    },
    {
      "id": "w0165",
      "word": "中",
      "senses": [
        {
          "id": "w0165.a1",
          "text": "合乎、符合",
          "valid": true
        },
        {
          "id": "w0165.a2",
          "text": "射中",
          "valid": false
        },
        {
          "id": "w0165.a3",
          "text": "内心",
          "valid": false
        },
        {
          "id": "w0165.a4",
          "text": "中间",
          "valid": false
        }
      ]
    },
    {
      "id": "w0166",
      "word": "盖",
      "senses": [
        {
          "id": "w0166.a1",
          "text": "通「盍」，怎么、何",
          "valid": true
        },
        {
          "id": "w0166.a2",
          "text": "盖住",
          "valid": false
        },
        {
          "id": "w0166.a3",
          "text": "大概",
          "valid": false
        },
        {
          "id": "w0166.a4",
          "text": "盖子",
          "valid": false
        },
        {
          "id": "w0166.a5",
          "text": "大概，原来是",
          "valid": true
        },
        {
          "id": "w0166.a6",
          "text": "车盖，伞盖",
          "valid": true
        }
      ]
    },
    {
      "id": "w0167",
      "word": "因",
      "senses": [
        {
          "id": "w0167.a1",
          "text": "顺着、依照",
          "valid": true
        },
        {
          "id": "w0167.a2",
          "text": "于是、就",
          "valid": true
        },
        {
          "id": "w0167.a3",
          "text": "原因",
          "valid": false
        },
        {
          "id": "w0167.a4",
          "text": "于是",
          "valid": false
        },
        {
          "id": "w0167.a5",
          "text": "因为",
          "valid": false
        },
        {
          "id": "w0167.a6",
          "text": "凭借",
          "valid": false
        }
      ]
    },
    {
      "id": "w0168",
      "word": "踌躇",
      "senses": [
        {
          "id": "w0168.a1",
          "text": "从容自得的样子",
          "valid": true
        },
        {
          "id": "w0168.a2",
          "text": "犹豫不决",
          "valid": false
        },
        {
          "id": "w0168.a3",
          "text": "徘徊",
          "valid": false
        },
        {
          "id": "w0168.a4",
          "text": "踱步",
          "valid": false
        }
      ]
    },
    {
      "id": "w0169",
      "word": "窃",
      "senses": [
        {
          "id": "w0169.a1",
          "text": "私下、私自",
          "valid": true
        },
        {
          "id": "w0169.a2",
          "text": "窃取",
          "valid": false
        },
        {
          "id": "w0169.a3",
          "text": "暗中",
          "valid": false
        },
        {
          "id": "w0169.a4",
          "text": "偷窃",
          "valid": false
        }
      ]
    },
    {
      "id": "w0170",
      "word": "并",
      "senses": [
        {
          "id": "w0170.a1",
          "text": "兼并、吞并",
          "valid": true
        },
        {
          "id": "w0170.a2",
          "text": "并行",
          "valid": false
        },
        {
          "id": "w0170.a3",
          "text": "一起",
          "valid": false
        },
        {
          "id": "w0170.a4",
          "text": "并且",
          "valid": false
        }
      ]
    },
    {
      "id": "w0171",
      "word": "拔",
      "senses": [
        {
          "id": "w0171.a1",
          "text": "攻取、占领",
          "valid": true
        },
        {
          "id": "w0171.a2",
          "text": "超出、耸立",
          "valid": true
        },
        {
          "id": "w0171.a3",
          "text": "拔起",
          "valid": false
        },
        {
          "id": "w0171.a4",
          "text": "拔出",
          "valid": false
        },
        {
          "id": "w0171.a5",
          "text": "提拔",
          "valid": false
        },
        {
          "id": "w0171.a6",
          "text": "攻克",
          "valid": false
        }
      ]
    },
    {
      "id": "w0172",
      "word": "资",
      "senses": [
        {
          "id": "w0172.a1",
          "text": "资助、供给",
          "valid": true
        },
        {
          "id": "w0172.a2",
          "text": "凭借",
          "valid": false
        },
        {
          "id": "w0172.a3",
          "text": "资财",
          "valid": false
        },
        {
          "id": "w0172.a4",
          "text": "资质",
          "valid": false
        }
      ]
    },
    {
      "id": "w0173",
      "word": "让",
      "senses": [
        {
          "id": "w0173.a1",
          "text": "拒绝、推辞",
          "valid": true
        },
        {
          "id": "w0173.a2",
          "text": "责备",
          "valid": false
        },
        {
          "id": "w0173.a3",
          "text": "让出",
          "valid": false
        },
        {
          "id": "w0173.a4",
          "text": "谦让",
          "valid": false
        }
      ]
    },
    {
      "id": "w0174",
      "word": "竟",
      "senses": [
        {
          "id": "w0174.a1",
          "text": "完成、终了",
          "valid": true
        },
        {
          "id": "w0174.a2",
          "text": "终、全",
          "valid": true
        },
        {
          "id": "w0174.a3",
          "text": "竞相",
          "valid": false
        },
        {
          "id": "w0174.a4",
          "text": "终究",
          "valid": false
        },
        {
          "id": "w0174.a5",
          "text": "竟然",
          "valid": false
        },
        {
          "id": "w0174.a6",
          "text": "竞逐",
          "valid": false
        },
        {
          "id": "w0174.a7",
          "text": "终于",
          "valid": false
        }
      ]
    },
    {
      "id": "w0175",
      "word": "衷",
      "senses": [
        {
          "id": "w0175.a1",
          "text": "内心、真心",
          "valid": true
        },
        {
          "id": "w0175.a2",
          "text": "中间",
          "valid": false
        },
        {
          "id": "w0175.a3",
          "text": "衷心",
          "valid": false
        },
        {
          "id": "w0175.a4",
          "text": "衣襟",
          "valid": false
        }
      ]
    },
    {
      "id": "w0176",
      "word": "以",
      "senses": [
        {
          "id": "w0176.a1",
          "text": "用、凭借",
          "valid": true
        },
        {
          "id": "w0176.a2",
          "text": "因为",
          "valid": false
        },
        {
          "id": "w0176.a3",
          "text": "来（连词）",
          "valid": false
        },
        {
          "id": "w0176.a4",
          "text": "按照",
          "valid": false
        }
      ]
    },
    {
      "id": "w0177",
      "word": "抑",
      "senses": [
        {
          "id": "w0177.a1",
          "text": "还是、或者",
          "valid": true
        },
        {
          "id": "w0177.a2",
          "text": "压抑",
          "valid": false
        },
        {
          "id": "w0177.a3",
          "text": "抑制",
          "valid": false
        },
        {
          "id": "w0177.a4",
          "text": "抑或",
          "valid": false
        }
      ]
    },
    {
      "id": "w0178",
      "word": "奈之何",
      "senses": [
        {
          "id": "w0178.a1",
          "text": "怎么办",
          "valid": true
        },
        {
          "id": "w0178.a2",
          "text": "怎么能够",
          "valid": false
        },
        {
          "id": "w0178.a3",
          "text": "为什么",
          "valid": false
        },
        {
          "id": "w0178.a4",
          "text": "无奈",
          "valid": false
        }
      ]
    },
    {
      "id": "w0179",
      "word": "幸",
      "senses": [
        {
          "id": "w0179.a1",
          "text": "希望、侥幸",
          "valid": true
        },
        {
          "id": "w0179.a2",
          "text": "宠幸、皇帝临幸",
          "valid": true
        },
        {
          "id": "w0179.a3",
          "text": "宠幸、受宠",
          "valid": true
        },
        {
          "id": "w0179.a4",
          "text": "幸亏",
          "valid": false
        },
        {
          "id": "w0179.a5",
          "text": "幸运",
          "valid": false
        },
        {
          "id": "w0179.a6",
          "text": "宠幸",
          "valid": false
        },
        {
          "id": "w0179.a7",
          "text": "幸福",
          "valid": false
        },
        {
          "id": "w0179.a8",
          "text": "侥幸",
          "valid": false
        },
        {
          "id": "w0179.a9",
          "text": "幸好，幸而",
          "valid": true
        },
        {
          "id": "w0179.a10",
          "text": "宠爱，宠幸",
          "valid": true
        }
      ]
    },
    {
      "id": "w0180",
      "word": "浚",
      "senses": [
        {
          "id": "w0180.a1",
          "text": "疏通、深挖",
          "valid": true
        },
        {
          "id": "w0180.a2",
          "text": "竣工",
          "valid": false
        },
        {
          "id": "w0180.a3",
          "text": "浚河",
          "valid": false
        },
        {
          "id": "w0180.a4",
          "text": "俊美",
          "valid": false
        }
      ]
    },
    {
      "id": "w0181",
      "word": "董",
      "senses": [
        {
          "id": "w0181.a1",
          "text": "监督、管理",
          "valid": true
        },
        {
          "id": "w0181.a2",
          "text": "董事",
          "valid": false
        },
        {
          "id": "w0181.a3",
          "text": "懂得",
          "valid": false
        },
        {
          "id": "w0181.a4",
          "text": "董事长",
          "valid": false
        }
      ]
    },
    {
      "id": "w0182",
      "word": "休",
      "senses": [
        {
          "id": "w0182.a1",
          "text": "美好、福祉",
          "valid": true
        },
        {
          "id": "w0182.a2",
          "text": "停止",
          "valid": false
        },
        {
          "id": "w0182.a3",
          "text": "休息",
          "valid": false
        },
        {
          "id": "w0182.a4",
          "text": "休假",
          "valid": false
        }
      ]
    },
    {
      "id": "w0183",
      "word": "简",
      "senses": [
        {
          "id": "w0183.a1",
          "text": "选拔、挑选",
          "valid": true
        },
        {
          "id": "w0183.a2",
          "text": "竹简",
          "valid": false
        },
        {
          "id": "w0183.a3",
          "text": "简略",
          "valid": false
        },
        {
          "id": "w0183.a4",
          "text": "简单",
          "valid": false
        }
      ]
    },
    {
      "id": "w0184",
      "word": "蒙",
      "senses": [
        {
          "id": "w0184.a1",
          "text": "承蒙、受到",
          "valid": true
        },
        {
          "id": "w0184.a2",
          "text": "蒙受",
          "valid": false
        },
        {
          "id": "w0184.a3",
          "text": "蒙昧",
          "valid": false
        },
        {
          "id": "w0184.a4",
          "text": "蒙蔽",
          "valid": false
        }
      ]
    },
    {
      "id": "w0185",
      "word": "强",
      "senses": [
        {
          "id": "w0185.a1",
          "text": "勉强",
          "valid": true
        },
        {
          "id": "w0185.a2",
          "text": "强大、刚强",
          "valid": true
        },
        {
          "id": "w0185.a3",
          "text": "加强",
          "valid": false
        },
        {
          "id": "w0185.a4",
          "text": "强大",
          "valid": false
        },
        {
          "id": "w0185.a5",
          "text": "坚强",
          "valid": false
        },
        {
          "id": "w0185.a6",
          "text": "强壮",
          "valid": false
        }
      ]
    },
    {
      "id": "w0186",
      "word": "辨",
      "senses": [
        {
          "id": "w0186.a1",
          "text": "通「辩」，辩解",
          "valid": true
        },
        {
          "id": "w0186.a2",
          "text": "辨别",
          "valid": false
        },
        {
          "id": "w0186.a3",
          "text": "分辨",
          "valid": false
        },
        {
          "id": "w0186.a4",
          "text": "辩论",
          "valid": false
        }
      ]
    },
    {
      "id": "w0187",
      "word": "所以",
      "senses": [
        {
          "id": "w0187.a1",
          "text": "……的原因、缘由",
          "valid": true
        },
        {
          "id": "w0187.a2",
          "text": "……的原因",
          "valid": true
        },
        {
          "id": "w0187.a3",
          "text": "之所以",
          "valid": false
        },
        {
          "id": "w0187.a4",
          "text": "用来……的",
          "valid": false
        },
        {
          "id": "w0187.a5",
          "text": "因此",
          "valid": false
        }
      ]
    },
    {
      "id": "w0188",
      "word": "事",
      "senses": [
        {
          "id": "w0188.a1",
          "text": "侍奉",
          "valid": true
        },
        {
          "id": "w0188.a2",
          "text": "做、从事",
          "valid": true
        },
        {
          "id": "w0188.a3",
          "text": "事故",
          "valid": false
        },
        {
          "id": "w0188.a4",
          "text": "事情",
          "valid": false
        },
        {
          "id": "w0188.a5",
          "text": "从事",
          "valid": false
        }
      ]
    },
    {
      "id": "w0189",
      "word": "膏",
      "senses": [
        {
          "id": "w0189.a1",
          "text": "滋润、施加恩惠",
          "valid": true
        },
        {
          "id": "w0189.a2",
          "text": "使……肥沃",
          "valid": true
        },
        {
          "id": "w0189.a3",
          "text": "肥沃",
          "valid": false
        },
        {
          "id": "w0189.a4",
          "text": "油脂",
          "valid": false
        },
        {
          "id": "w0189.a5",
          "text": "膏药",
          "valid": false
        },
        {
          "id": "w0189.a6",
          "text": "富足",
          "valid": false
        }
      ]
    },
    {
      "id": "w0190",
      "word": "明",
      "senses": [
        {
          "id": "w0190.a1",
          "text": "明亮",
          "valid": true
        },
        {
          "id": "w0190.a2",
          "text": "明智、英明",
          "valid": true
        },
        {
          "id": "w0190.a3",
          "text": "明亮的光",
          "valid": false
        },
        {
          "id": "w0190.a4",
          "text": "明白",
          "valid": false
        },
        {
          "id": "w0190.a5",
          "text": "彰明、发扬",
          "valid": false
        },
        {
          "id": "w0190.a6",
          "text": "明天",
          "valid": false
        },
        {
          "id": "w0190.a7",
          "text": "说明",
          "valid": false
        }
      ]
    },
    {
      "id": "w0191",
      "word": "亲",
      "senses": [
        {
          "id": "w0191.a1",
          "text": "亲近、爱抚",
          "valid": true
        },
        {
          "id": "w0191.a2",
          "text": "亲人",
          "valid": false
        },
        {
          "id": "w0191.a3",
          "text": "父母",
          "valid": false
        },
        {
          "id": "w0191.a4",
          "text": "亲自",
          "valid": false
        }
      ]
    },
    {
      "id": "w0192",
      "word": "止",
      "senses": [
        {
          "id": "w0192.a1",
          "text": "达到并守住",
          "valid": true
        },
        {
          "id": "w0192.a2",
          "text": "阻止",
          "valid": false
        },
        {
          "id": "w0192.a3",
          "text": "停止",
          "valid": false
        },
        {
          "id": "w0192.a4",
          "text": "停留",
          "valid": false
        }
      ]
    },
    {
      "id": "w0193",
      "word": "本",
      "senses": [
        {
          "id": "w0193.a1",
          "text": "根本、本源",
          "valid": true
        },
        {
          "id": "w0193.a2",
          "text": "推究、考察",
          "valid": true
        },
        {
          "id": "w0193.a3",
          "text": "根、树根",
          "valid": true
        },
        {
          "id": "w0193.a4",
          "text": "书本",
          "valid": false
        },
        {
          "id": "w0193.a5",
          "text": "树木的根",
          "valid": false
        },
        {
          "id": "w0193.a6",
          "text": "本来",
          "valid": false
        },
        {
          "id": "w0193.a7",
          "text": "根本",
          "valid": false
        },
        {
          "id": "w0193.a8",
          "text": "草木的根，根本",
          "valid": true
        }
      ]
    },
    {
      "id": "w0194",
      "word": "齐",
      "senses": [
        {
          "id": "w0194.a1",
          "text": "使……整齐有序",
          "valid": true
        },
        {
          "id": "w0194.a2",
          "text": "治理",
          "valid": false
        },
        {
          "id": "w0194.a3",
          "text": "平等",
          "valid": false
        },
        {
          "id": "w0194.a4",
          "text": "整齐",
          "valid": false
        }
      ]
    },
    {
      "id": "w0195",
      "word": "格",
      "senses": [
        {
          "id": "w0195.a1",
          "text": "推究、探究",
          "valid": true
        },
        {
          "id": "w0195.a2",
          "text": "规格",
          "valid": false
        },
        {
          "id": "w0195.a3",
          "text": "阻隔",
          "valid": false
        },
        {
          "id": "w0195.a4",
          "text": "格子",
          "valid": false
        }
      ]
    },
    {
      "id": "w0196",
      "word": "壹是",
      "senses": [
        {
          "id": "w0196.a1",
          "text": "一概、一律",
          "valid": true
        },
        {
          "id": "w0196.a2",
          "text": "专一",
          "valid": false
        },
        {
          "id": "w0196.a3",
          "text": "一旦",
          "valid": false
        },
        {
          "id": "w0196.a4",
          "text": "一是",
          "valid": false
        }
      ]
    },
    {
      "id": "w0197",
      "word": "乍",
      "senses": [
        {
          "id": "w0197.a1",
          "text": "忽然、突然",
          "valid": true
        },
        {
          "id": "w0197.a2",
          "text": "刚刚",
          "valid": false
        },
        {
          "id": "w0197.a3",
          "text": "暂时",
          "valid": false
        },
        {
          "id": "w0197.a4",
          "text": "初次",
          "valid": false
        }
      ]
    },
    {
      "id": "w0198",
      "word": "端",
      "senses": [
        {
          "id": "w0198.a1",
          "text": "开头、萌芽",
          "valid": true
        },
        {
          "id": "w0198.a2",
          "text": "端正",
          "valid": false
        },
        {
          "id": "w0198.a3",
          "text": "头绪",
          "valid": false
        },
        {
          "id": "w0198.a4",
          "text": "顶端",
          "valid": false
        }
      ]
    },
    {
      "id": "w0199",
      "word": "然",
      "senses": [
        {
          "id": "w0199.a1",
          "text": "通「燃」，燃烧",
          "valid": true
        },
        {
          "id": "w0199.a2",
          "text": "对的",
          "valid": false
        },
        {
          "id": "w0199.a3",
          "text": "然而",
          "valid": false
        },
        {
          "id": "w0199.a4",
          "text": "这样",
          "valid": false
        }
      ]
    },
    {
      "id": "w0200",
      "word": "毂",
      "senses": [
        {
          "id": "w0200.a1",
          "text": "车轮中心",
          "valid": true
        },
        {
          "id": "w0200.a2",
          "text": "车辐",
          "valid": false
        },
        {
          "id": "w0200.a3",
          "text": "车轴",
          "valid": false
        },
        {
          "id": "w0200.a4",
          "text": "车轮外圈",
          "valid": false
        }
      ]
    },
    {
      "id": "w0201",
      "word": "企",
      "senses": [
        {
          "id": "w0201.a1",
          "text": "踮起脚跟",
          "valid": true
        },
        {
          "id": "w0201.a2",
          "text": "企望",
          "valid": false
        },
        {
          "id": "w0201.a3",
          "text": "抬起",
          "valid": false
        },
        {
          "id": "w0201.a4",
          "text": "企业",
          "valid": false
        }
      ]
    },
    {
      "id": "w0202",
      "word": "伐",
      "senses": [
        {
          "id": "w0202.a1",
          "text": "夸耀",
          "valid": true
        },
        {
          "id": "w0202.a2",
          "text": "攻打、讨伐",
          "valid": true
        },
        {
          "id": "w0202.a3",
          "text": "功劳",
          "valid": false
        },
        {
          "id": "w0202.a4",
          "text": "讨伐",
          "valid": false
        },
        {
          "id": "w0202.a5",
          "text": "砍伐",
          "valid": false
        },
        {
          "id": "w0202.a6",
          "text": "讨伐（天子）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0203",
      "word": "矜",
      "senses": [
        {
          "id": "w0203.a1",
          "text": "夸耀、自大",
          "valid": true
        },
        {
          "id": "w0203.a2",
          "text": "怜悯",
          "valid": false
        },
        {
          "id": "w0203.a3",
          "text": "庄重",
          "valid": false
        },
        {
          "id": "w0203.a4",
          "text": "矜持",
          "valid": false
        }
      ]
    },
    {
      "id": "w0204",
      "word": "败",
      "senses": [
        {
          "id": "w0204.a1",
          "text": "失败、毁坏",
          "valid": true
        },
        {
          "id": "w0204.a2",
          "text": "打败",
          "valid": false
        },
        {
          "id": "w0204.a3",
          "text": "破旧",
          "valid": false
        },
        {
          "id": "w0204.a4",
          "text": "衰败",
          "valid": false
        }
      ]
    },
    {
      "id": "w0205",
      "word": "树",
      "senses": [
        {
          "id": "w0205.a1",
          "text": "种植",
          "valid": true
        },
        {
          "id": "w0205.a2",
          "text": "树杈",
          "valid": false
        },
        {
          "id": "w0205.a3",
          "text": "树木",
          "valid": false
        },
        {
          "id": "w0205.a4",
          "text": "树立",
          "valid": false
        }
      ]
    },
    {
      "id": "w0206",
      "word": "实",
      "senses": [
        {
          "id": "w0206.a1",
          "text": "容纳、装满",
          "valid": true
        },
        {
          "id": "w0206.a2",
          "text": "果实、实际",
          "valid": true
        },
        {
          "id": "w0206.a3",
          "text": "实在",
          "valid": false
        },
        {
          "id": "w0206.a4",
          "text": "果实",
          "valid": false
        },
        {
          "id": "w0206.a5",
          "text": "确实",
          "valid": false
        },
        {
          "id": "w0206.a6",
          "text": "充实",
          "valid": false
        },
        {
          "id": "w0206.a7",
          "text": "果实（结果）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0207",
      "word": "拙",
      "senses": [
        {
          "id": "w0207.a1",
          "text": "笨拙、不善于",
          "valid": true
        },
        {
          "id": "w0207.a2",
          "text": "拙劣",
          "valid": false
        },
        {
          "id": "w0207.a3",
          "text": "质朴",
          "valid": false
        },
        {
          "id": "w0207.a4",
          "text": "笨",
          "valid": false
        }
      ]
    },
    {
      "id": "w0208",
      "word": "鬻",
      "senses": [
        {
          "id": "w0208.a1",
          "text": "卖",
          "valid": true
        },
        {
          "id": "w0208.a2",
          "text": "粥",
          "valid": false
        },
        {
          "id": "w0208.a3",
          "text": "养",
          "valid": false
        },
        {
          "id": "w0208.a4",
          "text": "买",
          "valid": false
        }
      ]
    },
    {
      "id": "w0209",
      "word": "蓬之心",
      "senses": [
        {
          "id": "w0209.a1",
          "text": "心窍不通、见识浅陋",
          "valid": true
        },
        {
          "id": "w0209.a2",
          "text": "蓬草",
          "valid": false
        },
        {
          "id": "w0209.a3",
          "text": "动荡的心",
          "valid": false
        },
        {
          "id": "w0209.a4",
          "text": "蓬松的心",
          "valid": false
        }
      ]
    },
    {
      "id": "w0210",
      "word": "焉",
      "senses": [
        {
          "id": "w0210.a1",
          "text": "于是、才",
          "valid": true
        },
        {
          "id": "w0210.a2",
          "text": "形容词词尾，……的样子",
          "valid": true
        },
        {
          "id": "w0210.a3",
          "text": "兼词「于此」",
          "valid": false
        },
        {
          "id": "w0210.a4",
          "text": "哪里",
          "valid": false
        },
        {
          "id": "w0210.a5",
          "text": "语气词",
          "valid": false
        }
      ]
    },
    {
      "id": "w0211",
      "word": "攻",
      "senses": [
        {
          "id": "w0211.a1",
          "text": "治疗",
          "valid": true
        },
        {
          "id": "w0211.a2",
          "text": "攻击",
          "valid": false
        },
        {
          "id": "w0211.a3",
          "text": "研究",
          "valid": false
        },
        {
          "id": "w0211.a4",
          "text": "攻打",
          "valid": false
        }
      ]
    },
    {
      "id": "w0212",
      "word": "亏",
      "senses": [
        {
          "id": "w0212.a1",
          "text": "使……受损",
          "valid": true
        },
        {
          "id": "w0212.a2",
          "text": "亏欠",
          "valid": false
        },
        {
          "id": "w0212.a3",
          "text": "亏损",
          "valid": false
        },
        {
          "id": "w0212.a4",
          "text": "亏心",
          "valid": false
        }
      ]
    },
    {
      "id": "w0213",
      "word": "任",
      "senses": [
        {
          "id": "w0213.a1",
          "text": "任命、保举",
          "valid": true
        },
        {
          "id": "w0213.a2",
          "text": "任性",
          "valid": false
        },
        {
          "id": "w0213.a3",
          "text": "责任",
          "valid": false
        },
        {
          "id": "w0213.a4",
          "text": "信任",
          "valid": false
        }
      ]
    },
    {
      "id": "w0214",
      "word": "晓",
      "senses": [
        {
          "id": "w0214.a1",
          "text": "使……明白、告知",
          "valid": true
        },
        {
          "id": "w0214.a2",
          "text": "知晓",
          "valid": false
        },
        {
          "id": "w0214.a3",
          "text": "天亮",
          "valid": false
        },
        {
          "id": "w0214.a4",
          "text": "晓畅",
          "valid": false
        }
      ]
    },
    {
      "id": "w0215",
      "word": "原",
      "senses": [
        {
          "id": "w0215.a1",
          "text": "推究、考察根源",
          "valid": true
        },
        {
          "id": "w0215.a2",
          "text": "草原",
          "valid": false
        },
        {
          "id": "w0215.a3",
          "text": "原谅",
          "valid": false
        },
        {
          "id": "w0215.a4",
          "text": "原来",
          "valid": false
        }
      ]
    },
    {
      "id": "w0216",
      "word": "其",
      "senses": [
        {
          "id": "w0216.a1",
          "text": "语气副词，一定、可要",
          "valid": true
        },
        {
          "id": "w0216.a2",
          "text": "其中",
          "valid": false
        },
        {
          "id": "w0216.a3",
          "text": "代词，他的",
          "valid": false
        },
        {
          "id": "w0216.a4",
          "text": "大概",
          "valid": false
        }
      ]
    },
    {
      "id": "w0217",
      "word": "组",
      "senses": [
        {
          "id": "w0217.a1",
          "text": "绳索",
          "valid": true
        },
        {
          "id": "w0217.a2",
          "text": "组织",
          "valid": false
        },
        {
          "id": "w0217.a3",
          "text": "组合",
          "valid": false
        },
        {
          "id": "w0217.a4",
          "text": "小组",
          "valid": false
        }
      ]
    },
    {
      "id": "w0218",
      "word": "函",
      "senses": [
        {
          "id": "w0218.a1",
          "text": "用匣子装",
          "valid": true
        },
        {
          "id": "w0218.a2",
          "text": "信封",
          "valid": false
        },
        {
          "id": "w0218.a3",
          "text": "匣子",
          "valid": false
        },
        {
          "id": "w0218.a4",
          "text": "包含",
          "valid": false
        }
      ]
    },
    {
      "id": "w0219",
      "word": "忽微",
      "senses": [
        {
          "id": "w0219.a1",
          "text": "极小的事物",
          "valid": true
        },
        {
          "id": "w0219.a2",
          "text": "忽然微小",
          "valid": false
        },
        {
          "id": "w0219.a3",
          "text": "细微",
          "valid": false
        },
        {
          "id": "w0219.a4",
          "text": "忽略细微",
          "valid": false
        }
      ]
    },
    {
      "id": "w0220",
      "word": "溺",
      "senses": [
        {
          "id": "w0220.a1",
          "text": "沉溺、迷恋",
          "valid": true
        },
        {
          "id": "w0220.a2",
          "text": "溺水",
          "valid": false
        },
        {
          "id": "w0220.a3",
          "text": "淹没",
          "valid": false
        },
        {
          "id": "w0220.a4",
          "text": "溺爱",
          "valid": false
        }
      ]
    },
    {
      "id": "w0221",
      "word": "志",
      "senses": [
        {
          "id": "w0221.a1",
          "text": "记忆、记载",
          "valid": true
        },
        {
          "id": "w0221.a2",
          "text": "志向、心志",
          "valid": true
        },
        {
          "id": "w0221.a3",
          "text": "做标记、记载",
          "valid": true
        },
        {
          "id": "w0221.a4",
          "text": "志气",
          "valid": false
        },
        {
          "id": "w0221.a5",
          "text": "志向",
          "valid": false
        },
        {
          "id": "w0221.a6",
          "text": "意志",
          "valid": false
        },
        {
          "id": "w0221.a7",
          "text": "记忆",
          "valid": false
        },
        {
          "id": "w0221.a8",
          "text": "记载",
          "valid": false
        }
      ]
    },
    {
      "id": "w0222",
      "word": "娴",
      "senses": [
        {
          "id": "w0222.a1",
          "text": "熟练、熟悉",
          "valid": true
        },
        {
          "id": "w0222.a2",
          "text": "安闲",
          "valid": false
        },
        {
          "id": "w0222.a3",
          "text": "文雅",
          "valid": false
        },
        {
          "id": "w0222.a4",
          "text": "娴静",
          "valid": false
        }
      ]
    },
    {
      "id": "w0223",
      "word": "害",
      "senses": [
        {
          "id": "w0223.a1",
          "text": "嫉妒、忌害",
          "valid": true
        },
        {
          "id": "w0223.a2",
          "text": "妨碍",
          "valid": false
        },
        {
          "id": "w0223.a3",
          "text": "伤害",
          "valid": false
        },
        {
          "id": "w0223.a4",
          "text": "祸害",
          "valid": false
        }
      ]
    },
    {
      "id": "w0224",
      "word": "约",
      "senses": [
        {
          "id": "w0224.a1",
          "text": "简约、简练",
          "valid": true
        },
        {
          "id": "w0224.a2",
          "text": "节约",
          "valid": false
        },
        {
          "id": "w0224.a3",
          "text": "约束",
          "valid": false
        },
        {
          "id": "w0224.a4",
          "text": "约定",
          "valid": false
        }
      ]
    },
    {
      "id": "w0225",
      "word": "指",
      "senses": [
        {
          "id": "w0225.a1",
          "text": "通「旨」，旨意",
          "valid": true
        },
        {
          "id": "w0225.a2",
          "text": "指责",
          "valid": false
        },
        {
          "id": "w0225.a3",
          "text": "指向",
          "valid": false
        },
        {
          "id": "w0225.a4",
          "text": "手指",
          "valid": false
        }
      ]
    },
    {
      "id": "w0226",
      "word": "迩",
      "senses": [
        {
          "id": "w0226.a1",
          "text": "近",
          "valid": true
        },
        {
          "id": "w0226.a2",
          "text": "事例",
          "valid": false
        },
        {
          "id": "w0226.a3",
          "text": "远",
          "valid": false
        },
        {
          "id": "w0226.a4",
          "text": "浅显",
          "valid": false
        }
      ]
    },
    {
      "id": "w0227",
      "word": "濯",
      "senses": [
        {
          "id": "w0227.a1",
          "text": "洗涤",
          "valid": true
        },
        {
          "id": "w0227.a2",
          "text": "池塘",
          "valid": false
        },
        {
          "id": "w0227.a3",
          "text": "污水",
          "valid": false
        },
        {
          "id": "w0227.a4",
          "text": "浑浊",
          "valid": false
        }
      ]
    },
    {
      "id": "w0228",
      "word": "贸",
      "senses": [
        {
          "id": "w0228.a1",
          "text": "贸易、交换",
          "valid": true
        },
        {
          "id": "w0228.a2",
          "text": "卖",
          "valid": false
        },
        {
          "id": "w0228.a3",
          "text": "买",
          "valid": false
        },
        {
          "id": "w0228.a4",
          "text": "交易场所",
          "valid": false
        }
      ]
    },
    {
      "id": "w0229",
      "word": "愆",
      "senses": [
        {
          "id": "w0229.a1",
          "text": "拖延、错过",
          "valid": true
        },
        {
          "id": "w0229.a2",
          "text": "迁徙",
          "valid": false
        },
        {
          "id": "w0229.a3",
          "text": "罪过",
          "valid": false
        },
        {
          "id": "w0229.a4",
          "text": "快乐",
          "valid": false
        }
      ]
    },
    {
      "id": "w0230",
      "word": "将",
      "senses": [
        {
          "id": "w0230.a1",
          "text": "请、愿",
          "valid": true
        },
        {
          "id": "w0230.a2",
          "text": "将军",
          "valid": false
        },
        {
          "id": "w0230.a3",
          "text": "将要",
          "valid": false
        },
        {
          "id": "w0230.a4",
          "text": "率领",
          "valid": false
        }
      ]
    },
    {
      "id": "w0231",
      "word": "咎",
      "senses": [
        {
          "id": "w0231.a1",
          "text": "灾祸、不吉",
          "valid": true
        },
        {
          "id": "w0231.a2",
          "text": "过错",
          "valid": false
        },
        {
          "id": "w0231.a3",
          "text": "罪过",
          "valid": false
        },
        {
          "id": "w0231.a4",
          "text": "责怪",
          "valid": false
        }
      ]
    },
    {
      "id": "w0232",
      "word": "贿",
      "senses": [
        {
          "id": "w0232.a1",
          "text": "财物、嫁妆",
          "valid": true
        },
        {
          "id": "w0232.a2",
          "text": "贿赂罪",
          "valid": false
        },
        {
          "id": "w0232.a3",
          "text": "赠送",
          "valid": false
        },
        {
          "id": "w0232.a4",
          "text": "贿赂",
          "valid": false
        }
      ]
    },
    {
      "id": "w0233",
      "word": "耽",
      "senses": [
        {
          "id": "w0233.a1",
          "text": "沉溺、迷恋",
          "valid": true
        },
        {
          "id": "w0233.a2",
          "text": "耽误",
          "valid": false
        },
        {
          "id": "w0233.a3",
          "text": "耳大下垂",
          "valid": false
        },
        {
          "id": "w0233.a4",
          "text": "耽搁",
          "valid": false
        }
      ]
    },
    {
      "id": "w0234",
      "word": "爽",
      "senses": [
        {
          "id": "w0234.a1",
          "text": "差错、违背",
          "valid": true
        },
        {
          "id": "w0234.a2",
          "text": "舒服",
          "valid": false
        },
        {
          "id": "w0234.a3",
          "text": "明亮",
          "valid": false
        },
        {
          "id": "w0234.a4",
          "text": "爽快",
          "valid": false
        }
      ]
    },
    {
      "id": "w0235",
      "word": "极",
      "senses": [
        {
          "id": "w0235.a1",
          "text": "准则、尽头",
          "valid": true
        },
        {
          "id": "w0235.a2",
          "text": "穷尽、尽情",
          "valid": true
        },
        {
          "id": "w0235.a3",
          "text": "北极",
          "valid": false
        },
        {
          "id": "w0235.a4",
          "text": "极点",
          "valid": false
        },
        {
          "id": "w0235.a5",
          "text": "极其",
          "valid": false
        }
      ]
    },
    {
      "id": "w0236",
      "word": "寻",
      "senses": [
        {
          "id": "w0236.a1",
          "text": "寻找",
          "valid": true
        },
        {
          "id": "w0236.a2",
          "text": "探寻",
          "valid": false
        },
        {
          "id": "w0236.a3",
          "text": "不久",
          "valid": false
        },
        {
          "id": "w0236.a4",
          "text": "长度单位",
          "valid": false
        }
      ]
    },
    {
      "id": "w0237",
      "word": "自",
      "senses": [
        {
          "id": "w0237.a1",
          "text": "空自、徒然",
          "valid": true
        },
        {
          "id": "w0237.a2",
          "text": "自己",
          "valid": false
        },
        {
          "id": "w0237.a3",
          "text": "自然",
          "valid": false
        },
        {
          "id": "w0237.a4",
          "text": "从",
          "valid": false
        }
      ]
    },
    {
      "id": "w0238",
      "word": "空",
      "senses": [
        {
          "id": "w0238.a1",
          "text": "空自、白白地",
          "valid": true
        },
        {
          "id": "w0238.a2",
          "text": "空闲",
          "valid": false
        },
        {
          "id": "w0238.a3",
          "text": "空洞",
          "valid": false
        },
        {
          "id": "w0238.a4",
          "text": "天空",
          "valid": false
        }
      ]
    },
    {
      "id": "w0239",
      "word": "济",
      "senses": [
        {
          "id": "w0239.a1",
          "text": "扶助、救济",
          "valid": true
        },
        {
          "id": "w0239.a2",
          "text": "成功",
          "valid": false
        },
        {
          "id": "w0239.a3",
          "text": "渡河",
          "valid": false
        },
        {
          "id": "w0239.a4",
          "text": "济世",
          "valid": false
        }
      ]
    },
    {
      "id": "w0240",
      "word": "捷",
      "senses": [
        {
          "id": "w0240.a1",
          "text": "胜利、成功",
          "valid": true
        },
        {
          "id": "w0240.a2",
          "text": "捷报",
          "valid": false
        },
        {
          "id": "w0240.a3",
          "text": "捷径",
          "valid": false
        },
        {
          "id": "w0240.a4",
          "text": "敏捷",
          "valid": false
        }
      ]
    },
    {
      "id": "w0241",
      "word": "都会",
      "senses": [
        {
          "id": "w0241.a1",
          "text": "都市、大城市",
          "valid": true
        },
        {
          "id": "w0241.a2",
          "text": "都会聚集",
          "valid": false
        },
        {
          "id": "w0241.a3",
          "text": "首都",
          "valid": false
        },
        {
          "id": "w0241.a4",
          "text": "都会（副词）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0242",
      "word": "参差",
      "senses": [
        {
          "id": "w0242.a1",
          "text": "不整齐、高低不齐",
          "valid": true
        },
        {
          "id": "w0242.a2",
          "text": "差不多",
          "valid": false
        },
        {
          "id": "w0242.a3",
          "text": "参差（乐器）",
          "valid": false
        },
        {
          "id": "w0242.a4",
          "text": "差错",
          "valid": false
        }
      ]
    },
    {
      "id": "w0243",
      "word": "天堑",
      "senses": [
        {
          "id": "w0243.a1",
          "text": "天然的壕沟、险阻",
          "valid": true
        },
        {
          "id": "w0243.a2",
          "text": "天边",
          "valid": false
        },
        {
          "id": "w0243.a3",
          "text": "天堑（桥名）",
          "valid": false
        },
        {
          "id": "w0243.a4",
          "text": "天色",
          "valid": false
        }
      ]
    },
    {
      "id": "w0244",
      "word": "盈",
      "senses": [
        {
          "id": "w0244.a1",
          "text": "满、充满",
          "valid": true
        },
        {
          "id": "w0244.a2",
          "text": "满、充盈",
          "valid": true
        },
        {
          "id": "w0244.a3",
          "text": "盈利",
          "valid": false
        },
        {
          "id": "w0244.a4",
          "text": "盈余",
          "valid": false
        },
        {
          "id": "w0244.a5",
          "text": "轻盈",
          "valid": false
        }
      ]
    },
    {
      "id": "w0245",
      "word": "嘉",
      "senses": [
        {
          "id": "w0245.a1",
          "text": "美好",
          "valid": true
        },
        {
          "id": "w0245.a2",
          "text": "善",
          "valid": false
        },
        {
          "id": "w0245.a3",
          "text": "嘉奖",
          "valid": false
        },
        {
          "id": "w0245.a4",
          "text": "高兴",
          "valid": false
        }
      ]
    },
    {
      "id": "w0246",
      "word": "图",
      "senses": [
        {
          "id": "w0246.a1",
          "text": "描绘、画下",
          "valid": true
        },
        {
          "id": "w0246.a2",
          "text": "图谋",
          "valid": false
        },
        {
          "id": "w0246.a3",
          "text": "图画",
          "valid": false
        },
        {
          "id": "w0246.a4",
          "text": "地图",
          "valid": false
        }
      ]
    },
    {
      "id": "w0247",
      "word": "佳",
      "senses": [
        {
          "id": "w0247.a1",
          "text": "美好、著名",
          "valid": true
        },
        {
          "id": "w0247.a2",
          "text": "佳节",
          "valid": false
        },
        {
          "id": "w0247.a3",
          "text": "佳人",
          "valid": false
        },
        {
          "id": "w0247.a4",
          "text": "好（身体）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0248",
      "word": "少驻",
      "senses": [
        {
          "id": "w0248.a1",
          "text": "稍稍停留",
          "valid": true
        },
        {
          "id": "w0248.a2",
          "text": "减少驻扎",
          "valid": false
        },
        {
          "id": "w0248.a3",
          "text": "很少驻扎",
          "valid": false
        },
        {
          "id": "w0248.a4",
          "text": "年轻驻守",
          "valid": false
        }
      ]
    },
    {
      "id": "w0249",
      "word": "厌",
      "senses": [
        {
          "id": "w0249.a1",
          "text": "满足",
          "valid": true
        },
        {
          "id": "w0249.a2",
          "text": "厌恶、讨厌",
          "valid": true
        },
        {
          "id": "w0249.a3",
          "text": "厌倦",
          "valid": false
        },
        {
          "id": "w0249.a4",
          "text": "压住",
          "valid": false
        },
        {
          "id": "w0249.a5",
          "text": "压",
          "valid": false
        },
        {
          "id": "w0249.a6",
          "text": "厌恶",
          "valid": false
        },
        {
          "id": "w0249.a7",
          "text": "厌烦",
          "valid": false
        }
      ]
    },
    {
      "id": "w0250",
      "word": "算",
      "senses": [
        {
          "id": "w0250.a1",
          "text": "料想、算来",
          "valid": true
        },
        {
          "id": "w0250.a2",
          "text": "计算",
          "valid": false
        },
        {
          "id": "w0250.a3",
          "text": "打算",
          "valid": false
        },
        {
          "id": "w0250.a4",
          "text": "算作",
          "valid": false
        }
      ]
    },
    {
      "id": "w0251",
      "word": "工",
      "senses": [
        {
          "id": "w0251.a1",
          "text": "精巧、工整",
          "valid": true
        },
        {
          "id": "w0251.a2",
          "text": "工匠",
          "valid": false
        },
        {
          "id": "w0251.a3",
          "text": "工作",
          "valid": false
        },
        {
          "id": "w0251.a4",
          "text": "工人",
          "valid": false
        }
      ]
    },
    {
      "id": "w0252",
      "word": "为",
      "senses": [
        {
          "id": "w0252.a1",
          "text": "替、给",
          "valid": true
        },
        {
          "id": "w0252.a2",
          "text": "为了",
          "valid": false
        },
        {
          "id": "w0252.a3",
          "text": "成为",
          "valid": false
        },
        {
          "id": "w0252.a4",
          "text": "是",
          "valid": false
        }
      ]
    },
    {
      "id": "w0253",
      "word": "偻",
      "senses": [
        {
          "id": "w0253.a1",
          "text": "驼背",
          "valid": true
        },
        {
          "id": "w0253.a2",
          "text": "弯曲",
          "valid": false
        },
        {
          "id": "w0253.a3",
          "text": "蝼蚁",
          "valid": false
        },
        {
          "id": "w0253.a4",
          "text": "佝偻病",
          "valid": false
        }
      ]
    },
    {
      "id": "w0254",
      "word": "业",
      "senses": [
        {
          "id": "w0254.a1",
          "text": "以……为业",
          "valid": true
        },
        {
          "id": "w0254.a2",
          "text": "事业",
          "valid": false
        },
        {
          "id": "w0254.a3",
          "text": "已经",
          "valid": false
        },
        {
          "id": "w0254.a4",
          "text": "学业",
          "valid": false
        }
      ]
    },
    {
      "id": "w0255",
      "word": "莳",
      "senses": [
        {
          "id": "w0255.a1",
          "text": "栽种",
          "valid": true
        },
        {
          "id": "w0255.a2",
          "text": "时令",
          "valid": false
        },
        {
          "id": "w0255.a3",
          "text": "莳花",
          "valid": false
        },
        {
          "id": "w0255.a4",
          "text": "移植",
          "valid": false
        }
      ]
    },
    {
      "id": "w0256",
      "word": "烦",
      "senses": [
        {
          "id": "w0256.a1",
          "text": "使……繁多、烦扰",
          "valid": true
        },
        {
          "id": "w0256.a2",
          "text": "麻烦",
          "valid": false
        },
        {
          "id": "w0256.a3",
          "text": "烦闷",
          "valid": false
        },
        {
          "id": "w0256.a4",
          "text": "厌烦",
          "valid": false
        }
      ]
    },
    {
      "id": "w0257",
      "word": "病",
      "senses": [
        {
          "id": "w0257.a1",
          "text": "困苦、疲惫",
          "valid": true
        },
        {
          "id": "w0257.a2",
          "text": "疾病",
          "valid": true
        },
        {
          "id": "w0257.a3",
          "text": "担心",
          "valid": false
        },
        {
          "id": "w0257.a4",
          "text": "弊病",
          "valid": false
        }
      ]
    },
    {
      "id": "w0258",
      "word": "索",
      "senses": [
        {
          "id": "w0258.a1",
          "text": "搜索、寻求",
          "valid": true
        },
        {
          "id": "w0258.a2",
          "text": "索取",
          "valid": false
        },
        {
          "id": "w0258.a3",
          "text": "绳索",
          "valid": false
        },
        {
          "id": "w0258.a4",
          "text": "索然",
          "valid": false
        }
      ]
    },
    {
      "id": "w0259",
      "word": "四荒",
      "senses": [
        {
          "id": "w0259.a1",
          "text": "四方荒远之地",
          "valid": true
        },
        {
          "id": "w0259.a2",
          "text": "四座荒山",
          "valid": false
        },
        {
          "id": "w0259.a3",
          "text": "四个荒年",
          "valid": false
        },
        {
          "id": "w0259.a4",
          "text": "四面荒凉",
          "valid": false
        }
      ]
    },
    {
      "id": "w0260",
      "word": "危",
      "senses": [
        {
          "id": "w0260.a1",
          "text": "高",
          "valid": true
        },
        {
          "id": "w0260.a2",
          "text": "正直",
          "valid": false
        },
        {
          "id": "w0260.a3",
          "text": "危急",
          "valid": false
        },
        {
          "id": "w0260.a4",
          "text": "危险",
          "valid": false
        }
      ]
    },
    {
      "id": "w0261",
      "word": "忿",
      "senses": [
        {
          "id": "w0261.a1",
          "text": "愤怒、怨恨",
          "valid": true
        },
        {
          "id": "w0261.a2",
          "text": "忿忿不平",
          "valid": false
        },
        {
          "id": "w0261.a3",
          "text": "愤恨",
          "valid": false
        },
        {
          "id": "w0261.a4",
          "text": "喜",
          "valid": false
        }
      ]
    },
    {
      "id": "w0262",
      "word": "遣",
      "senses": [
        {
          "id": "w0262.a1",
          "text": "休弃、遣回",
          "valid": true
        },
        {
          "id": "w0262.a2",
          "text": "遣送",
          "valid": false
        },
        {
          "id": "w0262.a3",
          "text": "派遣",
          "valid": false
        },
        {
          "id": "w0262.a4",
          "text": "打发",
          "valid": false
        }
      ]
    },
    {
      "id": "w0263",
      "word": "自由",
      "senses": [
        {
          "id": "w0263.a1",
          "text": "自作主张",
          "valid": true
        },
        {
          "id": "w0263.a2",
          "text": "自行其是",
          "valid": false
        },
        {
          "id": "w0263.a3",
          "text": "自在",
          "valid": false
        },
        {
          "id": "w0263.a4",
          "text": "不受拘束",
          "valid": false
        }
      ]
    },
    {
      "id": "w0264",
      "word": "阖",
      "senses": [
        {
          "id": "w0264.a1",
          "text": "关闭",
          "valid": true
        },
        {
          "id": "w0264.a2",
          "text": "合上（书）",
          "valid": false
        },
        {
          "id": "w0264.a3",
          "text": "阖家",
          "valid": false
        },
        {
          "id": "w0264.a4",
          "text": "全、总共",
          "valid": false
        }
      ]
    },
    {
      "id": "w0265",
      "word": "侧",
      "senses": [
        {
          "id": "w0265.a1",
          "text": "倾斜地、从侧面",
          "valid": true
        },
        {
          "id": "w0265.a2",
          "text": "侧耳",
          "valid": false
        },
        {
          "id": "w0265.a3",
          "text": "旁边",
          "valid": false
        },
        {
          "id": "w0265.a4",
          "text": "偏",
          "valid": false
        }
      ]
    },
    {
      "id": "w0266",
      "word": "搏",
      "senses": [
        {
          "id": "w0266.a1",
          "text": "撞击、拍打",
          "valid": true
        },
        {
          "id": "w0266.a2",
          "text": "赌博",
          "valid": false
        },
        {
          "id": "w0266.a3",
          "text": "搏斗",
          "valid": false
        },
        {
          "id": "w0266.a4",
          "text": "搏击",
          "valid": false
        }
      ]
    },
    {
      "id": "w0267",
      "word": "徐",
      "senses": [
        {
          "id": "w0267.a1",
          "text": "缓慢",
          "valid": true
        },
        {
          "id": "w0267.a2",
          "text": "慢慢地",
          "valid": true
        },
        {
          "id": "w0267.a3",
          "text": "很快",
          "valid": false
        },
        {
          "id": "w0267.a4",
          "text": "徐州",
          "valid": false
        },
        {
          "id": "w0267.a5",
          "text": "徐徐",
          "valid": false
        },
        {
          "id": "w0267.a6",
          "text": "徐缓",
          "valid": false
        },
        {
          "id": "w0267.a7",
          "text": "迅速",
          "valid": false
        }
      ]
    },
    {
      "id": "w0268",
      "word": "惨",
      "senses": [
        {
          "id": "w0268.a1",
          "text": "凄惨、悲伤",
          "valid": true
        },
        {
          "id": "w0268.a2",
          "text": "程度深",
          "valid": false
        },
        {
          "id": "w0268.a3",
          "text": "狠毒",
          "valid": false
        },
        {
          "id": "w0268.a4",
          "text": "惨白",
          "valid": false
        }
      ]
    },
    {
      "id": "w0269",
      "word": "转",
      "senses": [
        {
          "id": "w0269.a1",
          "text": "转动",
          "valid": true
        },
        {
          "id": "w0269.a2",
          "text": "转身",
          "valid": false
        },
        {
          "id": "w0269.a3",
          "text": "转调",
          "valid": false
        },
        {
          "id": "w0269.a4",
          "text": "转达",
          "valid": false
        }
      ]
    },
    {
      "id": "w0270",
      "word": "幽咽",
      "senses": [
        {
          "id": "w0270.a1",
          "text": "低沉断续的哭声",
          "valid": true
        },
        {
          "id": "w0270.a2",
          "text": "咽下",
          "valid": false
        },
        {
          "id": "w0270.a3",
          "text": "幽深",
          "valid": false
        },
        {
          "id": "w0270.a4",
          "text": "幽静",
          "valid": false
        }
      ]
    },
    {
      "id": "w0271",
      "word": "难",
      "senses": [
        {
          "id": "w0271.a1",
          "text": "艰涩、不畅",
          "valid": true
        },
        {
          "id": "w0271.a2",
          "text": "困难、艰难",
          "valid": true
        },
        {
          "id": "w0271.a3",
          "text": "难以",
          "valid": false
        },
        {
          "id": "w0271.a4",
          "text": "困难",
          "valid": false
        },
        {
          "id": "w0271.a5",
          "text": "灾难",
          "valid": false
        },
        {
          "id": "w0271.a6",
          "text": "难得",
          "valid": false
        },
        {
          "id": "w0271.a7",
          "text": "责难",
          "valid": false
        }
      ]
    },
    {
      "id": "w0272",
      "word": "悄",
      "senses": [
        {
          "id": "w0272.a1",
          "text": "寂静、悄然",
          "valid": true
        },
        {
          "id": "w0272.a2",
          "text": "悄悄话",
          "valid": false
        },
        {
          "id": "w0272.a3",
          "text": "忧愁",
          "valid": false
        },
        {
          "id": "w0272.a4",
          "text": "悄悄",
          "valid": false
        }
      ]
    },
    {
      "id": "w0273",
      "word": "泣",
      "senses": [
        {
          "id": "w0273.a1",
          "text": "泪水",
          "valid": true
        },
        {
          "id": "w0273.a2",
          "text": "抽泣",
          "valid": false
        },
        {
          "id": "w0273.a3",
          "text": "哭泣、眼泪",
          "valid": false
        },
        {
          "id": "w0273.a4",
          "text": "哭泣声",
          "valid": false
        }
      ]
    },
    {
      "id": "w0274",
      "word": "襟",
      "senses": [
        {
          "id": "w0274.a1",
          "text": "以……为襟（意动）",
          "valid": true
        },
        {
          "id": "w0274.a2",
          "text": "胸怀",
          "valid": false
        },
        {
          "id": "w0274.a3",
          "text": "衣襟",
          "valid": false
        },
        {
          "id": "w0274.a4",
          "text": "衣领",
          "valid": false
        }
      ]
    },
    {
      "id": "w0275",
      "word": "控",
      "senses": [
        {
          "id": "w0275.a1",
          "text": "连接、控引",
          "valid": true
        },
        {
          "id": "w0275.a2",
          "text": "控告",
          "valid": false
        },
        {
          "id": "w0275.a3",
          "text": "操纵",
          "valid": false
        },
        {
          "id": "w0275.a4",
          "text": "控制",
          "valid": false
        }
      ]
    },
    {
      "id": "w0276",
      "word": "下",
      "senses": [
        {
          "id": "w0276.a1",
          "text": "使……下（使动）",
          "valid": true
        },
        {
          "id": "w0276.a2",
          "text": "降下",
          "valid": false
        },
        {
          "id": "w0276.a3",
          "text": "下凡",
          "valid": false
        },
        {
          "id": "w0276.a4",
          "text": "下面",
          "valid": false
        }
      ]
    },
    {
      "id": "w0277",
      "word": "雾、星",
      "senses": [
        {
          "id": "w0277.a1",
          "text": "名词作状语，像雾一样、像星一样",
          "valid": true
        },
        {
          "id": "w0277.a2",
          "text": "形容词",
          "valid": false
        },
        {
          "id": "w0277.a3",
          "text": "动词",
          "valid": false
        },
        {
          "id": "w0277.a4",
          "text": "名词，雾和星",
          "valid": false
        }
      ]
    },
    {
      "id": "w0278",
      "word": "枕",
      "senses": [
        {
          "id": "w0278.a1",
          "text": "倚靠、占据",
          "valid": true
        },
        {
          "id": "w0278.a2",
          "text": "靠近",
          "valid": false
        },
        {
          "id": "w0278.a3",
          "text": "枕着睡觉",
          "valid": false
        },
        {
          "id": "w0278.a4",
          "text": "枕头",
          "valid": false
        }
      ]
    },
    {
      "id": "w0279",
      "word": "尽",
      "senses": [
        {
          "id": "w0279.a1",
          "text": "全、都",
          "valid": true
        },
        {
          "id": "w0279.a2",
          "text": "尽力",
          "valid": false
        },
        {
          "id": "w0279.a3",
          "text": "尽头",
          "valid": false
        },
        {
          "id": "w0279.a4",
          "text": "完",
          "valid": false
        }
      ]
    },
    {
      "id": "w0280",
      "word": "再",
      "senses": [
        {
          "id": "w0280.a1",
          "text": "第二次",
          "valid": true
        },
        {
          "id": "w0280.a2",
          "text": "两次",
          "valid": true
        },
        {
          "id": "w0280.a3",
          "text": "再三",
          "valid": false
        },
        {
          "id": "w0280.a4",
          "text": "再次、又一次",
          "valid": false
        },
        {
          "id": "w0280.a5",
          "text": "再见",
          "valid": false
        },
        {
          "id": "w0280.a6",
          "text": "重复",
          "valid": false
        },
        {
          "id": "w0280.a7",
          "text": "又一次",
          "valid": false
        },
        {
          "id": "w0280.a8",
          "text": "再次",
          "valid": false
        }
      ]
    },
    {
      "id": "w0281",
      "word": "专",
      "senses": [
        {
          "id": "w0281.a1",
          "text": "独自专有",
          "valid": true
        },
        {
          "id": "w0281.a2",
          "text": "专一",
          "valid": false
        },
        {
          "id": "w0281.a3",
          "text": "专门",
          "valid": false
        },
        {
          "id": "w0281.a4",
          "text": "专家",
          "valid": false
        }
      ]
    },
    {
      "id": "w0282",
      "word": "加",
      "senses": [
        {
          "id": "w0282.a1",
          "text": "虚报、夸大",
          "valid": true
        },
        {
          "id": "w0282.a2",
          "text": "增加",
          "valid": false
        },
        {
          "id": "w0282.a3",
          "text": "更加",
          "valid": false
        },
        {
          "id": "w0282.a4",
          "text": "施加",
          "valid": false
        }
      ]
    },
    {
      "id": "w0283",
      "word": "朋",
      "senses": [
        {
          "id": "w0283.a1",
          "text": "志同道合的人",
          "valid": true
        },
        {
          "id": "w0283.a2",
          "text": "同伴",
          "valid": false
        },
        {
          "id": "w0283.a3",
          "text": "朋友",
          "valid": false
        },
        {
          "id": "w0283.a4",
          "text": "朋友（泛称）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0284",
      "word": "省",
      "senses": [
        {
          "id": "w0284.a1",
          "text": "反省、检查",
          "valid": true
        },
        {
          "id": "w0284.a2",
          "text": "节省",
          "valid": false
        },
        {
          "id": "w0284.a3",
          "text": "省份",
          "valid": false
        },
        {
          "id": "w0284.a4",
          "text": "省略",
          "valid": false
        }
      ]
    },
    {
      "id": "w0285",
      "word": "逾",
      "senses": [
        {
          "id": "w0285.a1",
          "text": "越过、超过",
          "valid": true
        },
        {
          "id": "w0285.a2",
          "text": "遥远",
          "valid": false
        },
        {
          "id": "w0285.a3",
          "text": "愉快",
          "valid": false
        },
        {
          "id": "w0285.a4",
          "text": "更加",
          "valid": false
        }
      ]
    },
    {
      "id": "w0286",
      "word": "罔",
      "senses": [
        {
          "id": "w0286.a1",
          "text": "蒙蔽、迷惑",
          "valid": true
        },
        {
          "id": "w0286.a2",
          "text": "通「网」，张网陷害",
          "valid": true
        },
        {
          "id": "w0286.a3",
          "text": "网",
          "valid": false
        },
        {
          "id": "w0286.a4",
          "text": "没有",
          "valid": false
        },
        {
          "id": "w0286.a5",
          "text": "诬陷",
          "valid": false
        },
        {
          "id": "w0286.a6",
          "text": "欺骗",
          "valid": false
        },
        {
          "id": "w0286.a7",
          "text": "迷惘",
          "valid": false
        }
      ]
    },
    {
      "id": "w0287",
      "word": "箪",
      "senses": [
        {
          "id": "w0287.a1",
          "text": "盛饭的竹器",
          "valid": true
        },
        {
          "id": "w0287.a2",
          "text": "竹筐",
          "valid": false
        },
        {
          "id": "w0287.a3",
          "text": "碗",
          "valid": false
        },
        {
          "id": "w0287.a4",
          "text": "篮子",
          "valid": false
        }
      ]
    },
    {
      "id": "w0288",
      "word": "托",
      "senses": [
        {
          "id": "w0288.a1",
          "text": "假托、借口",
          "valid": true
        },
        {
          "id": "w0288.a2",
          "text": "托词",
          "valid": false
        },
        {
          "id": "w0288.a3",
          "text": "托付",
          "valid": false
        },
        {
          "id": "w0288.a4",
          "text": "寄托",
          "valid": false
        }
      ]
    },
    {
      "id": "w0289",
      "word": "相持",
      "senses": [
        {
          "id": "w0289.a1",
          "text": "相持不下、对峙",
          "valid": true
        },
        {
          "id": "w0289.a2",
          "text": "互相坚持",
          "valid": false
        },
        {
          "id": "w0289.a3",
          "text": "互相扶持",
          "valid": false
        },
        {
          "id": "w0289.a4",
          "text": "相互制约",
          "valid": false
        }
      ]
    },
    {
      "id": "w0290",
      "word": "引",
      "senses": [
        {
          "id": "w0290.a1",
          "text": "率领、带领",
          "valid": true
        },
        {
          "id": "w0290.a2",
          "text": "引导",
          "valid": false
        },
        {
          "id": "w0290.a3",
          "text": "拉开",
          "valid": false
        },
        {
          "id": "w0290.a4",
          "text": "引用",
          "valid": false
        }
      ]
    },
    {
      "id": "w0291",
      "word": "接",
      "senses": [
        {
          "id": "w0291.a1",
          "text": "连接、相接",
          "valid": true
        },
        {
          "id": "w0291.a2",
          "text": "承接",
          "valid": false
        },
        {
          "id": "w0291.a3",
          "text": "接触",
          "valid": false
        },
        {
          "id": "w0291.a4",
          "text": "接见",
          "valid": false
        }
      ]
    },
    {
      "id": "w0292",
      "word": "还",
      "senses": [
        {
          "id": "w0292.a1",
          "text": "返回、回师",
          "valid": true
        },
        {
          "id": "w0292.a2",
          "text": "环绕",
          "valid": false
        },
        {
          "id": "w0292.a3",
          "text": "还是",
          "valid": false
        },
        {
          "id": "w0292.a4",
          "text": "归还",
          "valid": false
        }
      ]
    },
    {
      "id": "w0293",
      "word": "寡",
      "senses": [
        {
          "id": "w0293.a1",
          "text": "少、寡少",
          "valid": true
        },
        {
          "id": "w0293.a2",
          "text": "寡妇",
          "valid": false
        },
        {
          "id": "w0293.a3",
          "text": "寡淡",
          "valid": false
        },
        {
          "id": "w0293.a4",
          "text": "孤单",
          "valid": false
        }
      ]
    },
    {
      "id": "w0294",
      "word": "期",
      "senses": [
        {
          "id": "w0294.a1",
          "text": "至、及",
          "valid": true
        },
        {
          "id": "w0294.a2",
          "text": "日期",
          "valid": false
        },
        {
          "id": "w0294.a3",
          "text": "期待",
          "valid": false
        },
        {
          "id": "w0294.a4",
          "text": "期望",
          "valid": false
        },
        {
          "id": "w0294.a5",
          "text": "约定，约会",
          "valid": true
        },
        {
          "id": "w0294.a6",
          "text": "期限，时间",
          "valid": true
        }
      ]
    },
    {
      "id": "w0295",
      "word": "悉",
      "senses": [
        {
          "id": "w0295.a1",
          "text": "全、都",
          "valid": true
        },
        {
          "id": "w0295.a2",
          "text": "悉心",
          "valid": false
        },
        {
          "id": "w0295.a3",
          "text": "详尽",
          "valid": false
        },
        {
          "id": "w0295.a4",
          "text": "熟悉",
          "valid": false
        },
        {
          "id": "w0295.a5",
          "text": "详尽地知道",
          "valid": true
        }
      ]
    },
    {
      "id": "w0296",
      "word": "少",
      "senses": [
        {
          "id": "w0296.a1",
          "text": "一会儿、片刻",
          "valid": true
        },
        {
          "id": "w0296.a2",
          "text": "年轻",
          "valid": true
        },
        {
          "id": "w0296.a3",
          "text": "稀少",
          "valid": false
        },
        {
          "id": "w0296.a4",
          "text": "多少",
          "valid": false
        },
        {
          "id": "w0296.a5",
          "text": "不多，少量",
          "valid": true
        }
      ]
    },
    {
      "id": "w0297",
      "word": "属",
      "senses": [
        {
          "id": "w0297.a1",
          "text": "劝请、嘱托",
          "valid": true
        },
        {
          "id": "w0297.a2",
          "text": "连接",
          "valid": false
        },
        {
          "id": "w0297.a3",
          "text": "类",
          "valid": false
        },
        {
          "id": "w0297.a4",
          "text": "属于",
          "valid": false
        },
        {
          "id": "w0297.a5",
          "text": "类，等辈",
          "valid": true
        },
        {
          "id": "w0297.a6",
          "text": "通“嘱”，嘱托",
          "valid": true
        }
      ]
    },
    {
      "id": "w0298",
      "word": "望",
      "senses": [
        {
          "id": "w0298.a1",
          "text": "农历每月十五",
          "valid": true
        },
        {
          "id": "w0298.a2",
          "text": "远望",
          "valid": false
        },
        {
          "id": "w0298.a3",
          "text": "希望",
          "valid": false
        },
        {
          "id": "w0298.a4",
          "text": "名望",
          "valid": false
        },
        {
          "id": "w0298.a5",
          "text": "声望",
          "valid": false
        },
        {
          "id": "w0298.a6",
          "text": "远看，眺望",
          "valid": true
        },
        {
          "id": "w0298.a7",
          "text": "名望，声望",
          "valid": true
        }
      ]
    },
    {
      "id": "w0299",
      "word": "许",
      "senses": [
        {
          "id": "w0299.a1",
          "text": "答应、许诺",
          "valid": true
        },
        {
          "id": "w0299.a2",
          "text": "许可",
          "valid": false
        },
        {
          "id": "w0299.a3",
          "text": "赞同",
          "valid": false
        },
        {
          "id": "w0299.a4",
          "text": "左右（约数）",
          "valid": false
        },
        {
          "id": "w0299.a5",
          "text": "答应，允许",
          "valid": true
        },
        {
          "id": "w0299.a6",
          "text": "表约数，左右",
          "valid": true
        }
      ]
    },
    {
      "id": "w0300",
      "word": "宜",
      "senses": [
        {
          "id": "w0300.a1",
          "text": "难怪、理所当然",
          "valid": true
        },
        {
          "id": "w0300.a2",
          "text": "应当",
          "valid": false
        },
        {
          "id": "w0300.a3",
          "text": "便宜",
          "valid": false
        },
        {
          "id": "w0300.a4",
          "text": "适宜",
          "valid": false
        },
        {
          "id": "w0300.a5",
          "text": "合适，适宜",
          "valid": true
        }
      ]
    },
    {
      "id": "w0301",
      "word": "右",
      "senses": [
        {
          "id": "w0301.a1",
          "text": "上（秦汉以右为尊）",
          "valid": true
        },
        {
          "id": "w0301.a2",
          "text": "右面",
          "valid": false
        },
        {
          "id": "w0301.a3",
          "text": "助手",
          "valid": false
        },
        {
          "id": "w0301.a4",
          "text": "右边",
          "valid": true
        }
      ]
    },
    {
      "id": "w0302",
      "word": "造",
      "senses": [
        {
          "id": "w0302.a1",
          "text": "到……去、拜访",
          "valid": true
        },
        {
          "id": "w0302.a2",
          "text": "建造",
          "valid": false
        },
        {
          "id": "w0302.a3",
          "text": "造访（今义）",
          "valid": false
        },
        {
          "id": "w0302.a4",
          "text": "制造",
          "valid": false
        },
        {
          "id": "w0302.a5",
          "text": "制作，建造",
          "valid": true
        }
      ]
    },
    {
      "id": "w0303",
      "word": "治",
      "senses": [
        {
          "id": "w0303.a1",
          "text": "治理得好、安定",
          "valid": true
        },
        {
          "id": "w0303.a2",
          "text": "治疗",
          "valid": false
        },
        {
          "id": "w0303.a3",
          "text": "治罪",
          "valid": false
        },
        {
          "id": "w0303.a4",
          "text": "治理",
          "valid": false
        },
        {
          "id": "w0303.a5",
          "text": "治理，管理",
          "valid": true
        },
        {
          "id": "w0303.a6",
          "text": "医治",
          "valid": true
        }
      ]
    },
    {
      "id": "w0304",
      "word": "诸",
      "senses": [
        {
          "id": "w0304.a1",
          "text": "兼词「之乎」",
          "valid": true
        },
        {
          "id": "w0304.a2",
          "text": "之于",
          "valid": false
        },
        {
          "id": "w0304.a3",
          "text": "众、各",
          "valid": false
        },
        {
          "id": "w0304.a4",
          "text": "诸位",
          "valid": false
        },
        {
          "id": "w0304.a5",
          "text": "众多，各",
          "valid": true
        },
        {
          "id": "w0304.a6",
          "text": "相当于“之于”",
          "valid": true
        }
      ]
    },
    {
      "id": "w0305",
      "word": "殊",
      "senses": [
        {
          "id": "w0305.a1",
          "text": "不同、改变",
          "valid": true
        },
        {
          "id": "w0305.a2",
          "text": "特殊",
          "valid": false
        },
        {
          "id": "w0305.a3",
          "text": "殊死",
          "valid": false
        },
        {
          "id": "w0305.a4",
          "text": "特别",
          "valid": false
        }
      ]
    },
    {
      "id": "w0306",
      "word": "喻",
      "senses": [
        {
          "id": "w0306.a1",
          "text": "明白、理解",
          "valid": true
        },
        {
          "id": "w0306.a2",
          "text": "比喻",
          "valid": false
        },
        {
          "id": "w0306.a3",
          "text": "比方",
          "valid": false
        },
        {
          "id": "w0306.a4",
          "text": "晓喻",
          "valid": false
        }
      ]
    },
    {
      "id": "w0307",
      "word": "临",
      "senses": [
        {
          "id": "w0307.a1",
          "text": "面对",
          "valid": true
        },
        {
          "id": "w0307.a2",
          "text": "来临",
          "valid": false
        },
        {
          "id": "w0307.a3",
          "text": "将要",
          "valid": false
        },
        {
          "id": "w0307.a4",
          "text": "靠近",
          "valid": false
        }
      ]
    },
    {
      "id": "w0308",
      "word": "崩",
      "senses": [
        {
          "id": "w0308.a1",
          "text": "帝王去世",
          "valid": true
        },
        {
          "id": "w0308.a2",
          "text": "崩溃",
          "valid": false
        },
        {
          "id": "w0308.a3",
          "text": "山崩",
          "valid": false
        },
        {
          "id": "w0308.a4",
          "text": "崩塌",
          "valid": false
        }
      ]
    },
    {
      "id": "w0309",
      "word": "秋",
      "senses": [
        {
          "id": "w0309.a1",
          "text": "时候、时刻",
          "valid": true
        },
        {
          "id": "w0309.a2",
          "text": "秋天",
          "valid": false
        },
        {
          "id": "w0309.a3",
          "text": "秋季",
          "valid": false
        },
        {
          "id": "w0309.a4",
          "text": "年",
          "valid": false
        }
      ]
    },
    {
      "id": "w0310",
      "word": "弘",
      "senses": [
        {
          "id": "w0310.a1",
          "text": "宏大、发扬",
          "valid": true
        },
        {
          "id": "w0310.a2",
          "text": "大",
          "valid": false
        },
        {
          "id": "w0310.a3",
          "text": "光大",
          "valid": false
        },
        {
          "id": "w0310.a4",
          "text": "弘扬（今义）",
          "valid": false
        }
      ]
    },
    {
      "id": "w0311",
      "word": "臧",
      "senses": [
        {
          "id": "w0311.a1",
          "text": "善、好",
          "valid": true
        },
        {
          "id": "w0311.a2",
          "text": "贬低",
          "valid": false
        },
        {
          "id": "w0311.a3",
          "text": "臧否（评价）",
          "valid": false
        },
        {
          "id": "w0311.a4",
          "text": "藏匿",
          "valid": false
        }
      ]
    },
    {
      "id": "w0312",
      "word": "陟",
      "senses": [
        {
          "id": "w0312.a1",
          "text": "晋升、提拔",
          "valid": true
        },
        {
          "id": "w0312.a2",
          "text": "停滞",
          "valid": false
        },
        {
          "id": "w0312.a3",
          "text": "登山",
          "valid": false
        },
        {
          "id": "w0312.a4",
          "text": "惩罚",
          "valid": false
        }
      ]
    },
    {
      "id": "w0313",
      "word": "毕",
      "senses": [
        {
          "id": "w0313.a1",
          "text": "结束、完结",
          "valid": true
        },
        {
          "id": "w0313.a2",
          "text": "毕竟",
          "valid": false
        },
        {
          "id": "w0313.a3",
          "text": "全部",
          "valid": false
        },
        {
          "id": "w0313.a4",
          "text": "毕业",
          "valid": false
        }
      ]
    },
    {
      "id": "w0314",
      "word": "一",
      "senses": [
        {
          "id": "w0314.a1",
          "text": "统一",
          "valid": true
        },
        {
          "id": "w0314.a2",
          "text": "一样",
          "valid": false
        },
        {
          "id": "w0314.a3",
          "text": "一个",
          "valid": false
        },
        {
          "id": "w0314.a4",
          "text": "一旦",
          "valid": false
        }
      ]
    },
    {
      "id": "w0315",
      "word": "鉴",
      "senses": [
        {
          "id": "w0315.a1",
          "text": "以……为鉴（意动）",
          "valid": true
        },
        {
          "id": "w0315.a2",
          "text": "镜子",
          "valid": false
        },
        {
          "id": "w0315.a3",
          "text": "借鉴（今义）",
          "valid": false
        },
        {
          "id": "w0315.a4",
          "text": "鉴定",
          "valid": false
        }
      ]
    },
    {
      "id": "w0316",
      "word": "芜",
      "senses": [
        {
          "id": "w0316.a1",
          "text": "荒芜、长草",
          "valid": true
        },
        {
          "id": "w0316.a2",
          "text": "芜杂",
          "valid": false
        },
        {
          "id": "w0316.a3",
          "text": "丰茂",
          "valid": false
        },
        {
          "id": "w0316.a4",
          "text": "杂草",
          "valid": false
        }
      ]
    },
    {
      "id": "w0317",
      "word": "征",
      "senses": [
        {
          "id": "w0317.a1",
          "text": "远行、征途",
          "valid": true
        },
        {
          "id": "w0317.a2",
          "text": "征召",
          "valid": false
        },
        {
          "id": "w0317.a3",
          "text": "征服",
          "valid": false
        },
        {
          "id": "w0317.a4",
          "text": "征兆",
          "valid": false
        }
      ]
    },
    {
      "id": "w0318",
      "word": "审",
      "senses": [
        {
          "id": "w0318.a1",
          "text": "明白、深知",
          "valid": true
        },
        {
          "id": "w0318.a2",
          "text": "审判",
          "valid": false
        },
        {
          "id": "w0318.a3",
          "text": "仔细",
          "valid": false
        },
        {
          "id": "w0318.a4",
          "text": "审查",
          "valid": false
        }
      ]
    },
    {
      "id": "w0319",
      "word": "尚",
      "senses": [
        {
          "id": "w0319.a1",
          "text": "崇尚、喜好",
          "valid": true
        },
        {
          "id": "w0319.a2",
          "text": "还、仍然",
          "valid": true
        },
        {
          "id": "w0319.a3",
          "text": "还",
          "valid": false
        },
        {
          "id": "w0319.a4",
          "text": "高尚",
          "valid": false
        },
        {
          "id": "w0319.a5",
          "text": "尚且",
          "valid": false
        },
        {
          "id": "w0319.a6",
          "text": "崇尚",
          "valid": false
        }
      ]
    },
    {
      "id": "w0320",
      "word": "售",
      "senses": [
        {
          "id": "w0320.a1",
          "text": "考取、中第",
          "valid": true
        },
        {
          "id": "w0320.a2",
          "text": "出售",
          "valid": false
        },
        {
          "id": "w0320.a3",
          "text": "卖",
          "valid": false
        },
        {
          "id": "w0320.a4",
          "text": "实现",
          "valid": false
        }
      ]
    },
    {
      "id": "w0321",
      "word": "径",
      "senses": [
        {
          "id": "w0321.a1",
          "text": "径直、直接",
          "valid": true
        },
        {
          "id": "w0321.a2",
          "text": "小路",
          "valid": false
        },
        {
          "id": "w0321.a3",
          "text": "途径",
          "valid": false
        },
        {
          "id": "w0321.a4",
          "text": "直径",
          "valid": false
        }
      ]
    },
    {
      "id": "w0322",
      "word": "果然",
      "senses": [
        {
          "id": "w0322.a1",
          "text": "饱足的样子",
          "valid": true
        },
        {
          "id": "w0322.a2",
          "text": "果然如此",
          "valid": false
        },
        {
          "id": "w0322.a3",
          "text": "确实如此",
          "valid": false
        },
        {
          "id": "w0322.a4",
          "text": "果真",
          "valid": false
        }
      ]
    },
    {
      "id": "w0323",
      "word": "盘盘",
      "senses": [
        {
          "id": "w0323.a1",
          "text": "盘旋曲折",
          "valid": true
        },
        {
          "id": "w0323.a2",
          "text": "盘算",
          "valid": false
        },
        {
          "id": "w0323.a3",
          "text": "盘踞",
          "valid": false
        },
        {
          "id": "w0323.a4",
          "text": "盘子",
          "valid": false
        }
      ]
    },
    {
      "id": "w0324",
      "word": "扪",
      "senses": [
        {
          "id": "w0324.a1",
          "text": "摸、按住",
          "valid": true
        },
        {
          "id": "w0324.a2",
          "text": "门",
          "valid": false
        },
        {
          "id": "w0324.a3",
          "text": "扪心",
          "valid": false
        },
        {
          "id": "w0324.a4",
          "text": "抚摩",
          "valid": false
        }
      ]
    },
    {
      "id": "w0325",
      "word": "嗟",
      "senses": [
        {
          "id": "w0325.a1",
          "text": "感叹词，唉",
          "valid": true
        },
        {
          "id": "w0325.a2",
          "text": "嗟叹",
          "valid": false
        },
        {
          "id": "w0325.a3",
          "text": "赞叹",
          "valid": false
        },
        {
          "id": "w0325.a4",
          "text": "叹息",
          "valid": false
        }
      ]
    },
    {
      "id": "w0326",
      "word": "缘",
      "senses": [
        {
          "id": "w0326.a1",
          "text": "沿着、顺着",
          "valid": true
        },
        {
          "id": "w0326.a2",
          "text": "缘故",
          "valid": false
        },
        {
          "id": "w0326.a3",
          "text": "边缘",
          "valid": false
        },
        {
          "id": "w0326.a4",
          "text": "缘分",
          "valid": false
        }
      ]
    },
    {
      "id": "w0327",
      "word": "延",
      "senses": [
        {
          "id": "w0327.a1",
          "text": "邀请",
          "valid": true
        },
        {
          "id": "w0327.a2",
          "text": "延迟",
          "valid": false
        },
        {
          "id": "w0327.a3",
          "text": "蔓延",
          "valid": false
        },
        {
          "id": "w0327.a4",
          "text": "延长",
          "valid": false
        }
      ]
    },
    {
      "id": "w0328",
      "word": "鼓",
      "senses": [
        {
          "id": "w0328.a1",
          "text": "激起、振动",
          "valid": true
        },
        {
          "id": "w0328.a2",
          "text": "鼓励",
          "valid": false
        },
        {
          "id": "w0328.a3",
          "text": "击鼓",
          "valid": false
        },
        {
          "id": "w0328.a4",
          "text": "鼓声",
          "valid": false
        }
      ]
    },
    {
      "id": "w0329",
      "word": "臆",
      "senses": [
        {
          "id": "w0329.a1",
          "text": "胸、主观地",
          "valid": true
        },
        {
          "id": "w0329.a2",
          "text": "意想",
          "valid": false
        },
        {
          "id": "w0329.a3",
          "text": "主观臆断",
          "valid": false
        },
        {
          "id": "w0329.a4",
          "text": "臆测",
          "valid": false
        }
      ]
    },
    {
      "id": "w0330",
      "word": "详",
      "senses": [
        {
          "id": "w0330.a1",
          "text": "详细、完备",
          "valid": true
        },
        {
          "id": "w0330.a2",
          "text": "仔细看",
          "valid": false
        },
        {
          "id": "w0330.a3",
          "text": "知晓",
          "valid": false
        },
        {
          "id": "w0330.a4",
          "text": "祥和",
          "valid": false
        }
      ]
    },
    {
      "id": "w0331",
      "word": "夺",
      "senses": [
        {
          "id": "w0331.a1",
          "text": "强行改变",
          "valid": true
        },
        {
          "id": "w0331.a2",
          "text": "夺取",
          "valid": false
        },
        {
          "id": "w0331.a3",
          "text": "抢夺",
          "valid": false
        },
        {
          "id": "w0331.a4",
          "text": "夺目",
          "valid": false
        }
      ]
    },
    {
      "id": "w0332",
      "word": "笃",
      "senses": [
        {
          "id": "w0332.a1",
          "text": "病重、沉重",
          "valid": true
        },
        {
          "id": "w0332.a2",
          "text": "笃定",
          "valid": false
        },
        {
          "id": "w0332.a3",
          "text": "深厚",
          "valid": false
        },
        {
          "id": "w0332.a4",
          "text": "笃厚",
          "valid": false
        }
      ]
    },
    {
      "id": "w0333",
      "word": "弊",
      "senses": [
        {
          "id": "w0333.a1",
          "text": "弊端、弊病",
          "valid": true
        },
        {
          "id": "w0333.a2",
          "text": "破旧",
          "valid": false
        },
        {
          "id": "w0333.a3",
          "text": "弊绝",
          "valid": false
        },
        {
          "id": "w0333.a4",
          "text": "弊害",
          "valid": false
        }
      ]
    },
    {
      "id": "w0334",
      "word": "趋",
      "senses": [
        {
          "id": "w0334.a1",
          "text": "趋向、走向",
          "valid": true
        },
        {
          "id": "w0334.a2",
          "text": "趋附",
          "valid": false
        },
        {
          "id": "w0334.a3",
          "text": "趋势",
          "valid": false
        },
        {
          "id": "w0334.a4",
          "text": "奔赴",
          "valid": false
        }
      ]
    },
    {
      "id": "w0335",
      "word": "几",
      "senses": [
        {
          "id": "w0335.a1",
          "text": "几乎、差点",
          "valid": true
        },
        {
          "id": "w0335.a2",
          "text": "几个",
          "valid": false
        },
        {
          "id": "w0335.a3",
          "text": "几案",
          "valid": false
        },
        {
          "id": "w0335.a4",
          "text": "多少",
          "valid": false
        }
      ]
    },
    {
      "id": "w0336",
      "word": "岁",
      "senses": [
        {
          "id": "w0336.a1",
          "text": "每年（名作状）",
          "valid": true
        },
        {
          "id": "w0336.a2",
          "text": "岁数",
          "valid": false
        },
        {
          "id": "w0336.a3",
          "text": "年",
          "valid": false
        },
        {
          "id": "w0336.a4",
          "text": "年岁",
          "valid": false
        }
      ]
    },
    {
      "id": "w0337",
      "word": "置",
      "senses": [
        {
          "id": "w0337.a1",
          "text": "放置、设置",
          "valid": true
        },
        {
          "id": "w0337.a2",
          "text": "弃置",
          "valid": false
        },
        {
          "id": "w0337.a3",
          "text": "购置",
          "valid": false
        },
        {
          "id": "w0337.a4",
          "text": "安置",
          "valid": false
        }
      ]
    },
    {
      "id": "w0338",
      "word": "但",
      "senses": [
        {
          "id": "w0338.a1",
          "text": "只是、仅",
          "valid": true
        },
        {
          "id": "w0338.a2",
          "text": "徒然",
          "valid": false
        },
        {
          "id": "w0338.a3",
          "text": "然而",
          "valid": false
        },
        {
          "id": "w0338.a4",
          "text": "但是",
          "valid": false
        }
      ]
    },
    {
      "id": "w0339",
      "word": "至",
      "senses": [
        {
          "id": "w0339.a1",
          "text": "到",
          "valid": true
        },
        {
          "id": "w0339.a2",
          "text": "极点、到了极点",
          "valid": true
        },
        {
          "id": "w0339.a3",
          "text": "至于",
          "valid": false
        },
        {
          "id": "w0339.a4",
          "text": "甚至",
          "valid": false
        },
        {
          "id": "w0339.a5",
          "text": "极",
          "valid": false
        }
      ]
    },
    {
      "id": "w0340",
      "word": "域",
      "senses": [
        {
          "id": "w0340.a1",
          "text": "限制、使……定居",
          "valid": true
        },
        {
          "id": "w0340.a2",
          "text": "城池",
          "valid": false
        },
        {
          "id": "w0340.a3",
          "text": "领域",
          "valid": false
        },
        {
          "id": "w0340.a4",
          "text": "地域",
          "valid": false
        }
      ]
    },
    {
      "id": "w0341",
      "word": "威",
      "senses": [
        {
          "id": "w0341.a1",
          "text": "威慑、使……畏服",
          "valid": true
        },
        {
          "id": "w0341.a2",
          "text": "威严",
          "valid": false
        },
        {
          "id": "w0341.a3",
          "text": "威风",
          "valid": false
        },
        {
          "id": "w0341.a4",
          "text": "威力",
          "valid": false
        }
      ]
    },
    {
      "id": "w0342",
      "word": "委",
      "senses": [
        {
          "id": "w0342.a1",
          "text": "放弃、舍弃",
          "valid": true
        },
        {
          "id": "w0342.a2",
          "text": "委托",
          "valid": false
        },
        {
          "id": "w0342.a3",
          "text": "委派",
          "valid": false
        },
        {
          "id": "w0342.a4",
          "text": "委屈",
          "valid": false
        }
      ]
    },
    {
      "id": "w0343",
      "word": "南",
      "senses": [
        {
          "id": "w0343.a1",
          "text": "向南（名作状）",
          "valid": true
        },
        {
          "id": "w0343.a2",
          "text": "南方",
          "valid": false
        },
        {
          "id": "w0343.a3",
          "text": "南边",
          "valid": false
        },
        {
          "id": "w0343.a4",
          "text": "往南走",
          "valid": false
        }
      ]
    },
    {
      "id": "w0344",
      "word": "殷",
      "senses": [
        {
          "id": "w0344.a1",
          "text": "震动",
          "valid": true
        },
        {
          "id": "w0344.a2",
          "text": "富盛",
          "valid": false
        },
        {
          "id": "w0344.a3",
          "text": "殷红",
          "valid": false
        },
        {
          "id": "w0344.a4",
          "text": "殷切",
          "valid": false
        }
      ]
    },
    {
      "id": "w0345",
      "word": "顺",
      "senses": [
        {
          "id": "w0345.a1",
          "text": "归顺、服从",
          "valid": true
        },
        {
          "id": "w0345.a2",
          "text": "顺从",
          "valid": false
        },
        {
          "id": "w0345.a3",
          "text": "顺利",
          "valid": false
        },
        {
          "id": "w0345.a4",
          "text": "顺着",
          "valid": false
        }
      ]
    },
    {
      "id": "w0346",
      "word": "衿",
      "senses": [
        {
          "id": "w0346.a1",
          "text": "衣领",
          "valid": true
        },
        {
          "id": "w0346.a2",
          "text": "袖子",
          "valid": false
        },
        {
          "id": "w0346.a3",
          "text": "衣襟",
          "valid": false
        },
        {
          "id": "w0346.a4",
          "text": "腰带",
          "valid": false
        }
      ]
    },
    {
      "id": "w0347",
      "word": "掇",
      "senses": [
        {
          "id": "w0347.a1",
          "text": "拾取、摘取",
          "valid": true
        },
        {
          "id": "w0347.a2",
          "text": "度量",
          "valid": false
        },
        {
          "id": "w0347.a3",
          "text": "停止",
          "valid": false
        },
        {
          "id": "w0347.a4",
          "text": "挑选",
          "valid": false
        }
      ]
    },
    {
      "id": "w0348",
      "word": "怜",
      "senses": [
        {
          "id": "w0348.a1",
          "text": "可惜",
          "valid": true
        },
        {
          "id": "w0348.a2",
          "text": "可爱",
          "valid": false
        },
        {
          "id": "w0348.a3",
          "text": "爱惜",
          "valid": false
        },
        {
          "id": "w0348.a4",
          "text": "怜悯",
          "valid": false
        },
        {
          "id": "w0348.a5",
          "text": "怜爱，疼爱",
          "valid": true
        },
        {
          "id": "w0348.a6",
          "text": "可怜，值得同情",
          "valid": true
        }
      ]
    },
    {
      "id": "w0349",
      "word": "婚姻",
      "senses": [
        {
          "id": "w0349.a1",
          "text": "儿女亲家",
          "valid": true
        },
        {
          "id": "w0349.a2",
          "text": "结婚",
          "valid": false
        },
        {
          "id": "w0349.a3",
          "text": "婚约",
          "valid": false
        },
        {
          "id": "w0349.a4",
          "text": "嫁娶之事",
          "valid": false
        }
      ]
    },
    {
      "id": "w0350",
      "word": "东道主",
      "senses": [
        {
          "id": "w0350.a1",
          "text": "东方道路上招待过客的主人",
          "valid": true
        },
        {
          "id": "w0350.a2",
          "text": "东边的主人",
          "valid": false
        },
        {
          "id": "w0350.a3",
          "text": "请客的主人",
          "valid": false
        },
        {
          "id": "w0350.a4",
          "text": "郑国国君",
          "valid": false
        }
      ]
    },
    {
      "id": "w0351",
      "word": "颁",
      "senses": [
        {
          "id": "w0351.a1",
          "text": "通「斑」，斑白",
          "valid": true
        },
        {
          "id": "w0351.a2",
          "text": "分布",
          "valid": false
        },
        {
          "id": "w0351.a3",
          "text": "颁布",
          "valid": false
        },
        {
          "id": "w0351.a4",
          "text": "颁发",
          "valid": false
        }
      ]
    },
    {
      "id": "w0352",
      "word": "列",
      "senses": [
        {
          "id": "w0352.a1",
          "text": "通「裂」，裂开",
          "valid": true
        },
        {
          "id": "w0352.a2",
          "text": "排列",
          "valid": false
        },
        {
          "id": "w0352.a3",
          "text": "众多",
          "valid": false
        },
        {
          "id": "w0352.a4",
          "text": "列队",
          "valid": false
        }
      ]
    },
    {
      "id": "w0353",
      "word": "讌",
      "senses": [
        {
          "id": "w0353.a1",
          "text": "通「宴」，宴饮",
          "valid": true
        },
        {
          "id": "w0353.a2",
          "text": "宴会",
          "valid": false
        },
        {
          "id": "w0353.a3",
          "text": "畅谈",
          "valid": false
        },
        {
          "id": "w0353.a4",
          "text": "闲谈",
          "valid": false
        }
      ]
    },
    {
      "id": "w0354",
      "word": "畔",
      "senses": [
        {
          "id": "w0354.a1",
          "text": "通「叛」，背叛",
          "valid": true
        },
        {
          "id": "w0354.a2",
          "text": "旁边",
          "valid": false
        },
        {
          "id": "w0354.a3",
          "text": "河畔",
          "valid": false
        },
        {
          "id": "w0354.a4",
          "text": "边界",
          "valid": false
        }
      ]
    },
    {
      "id": "w0355",
      "word": "贰",
      "senses": [
        {
          "id": "w0355.a1",
          "text": "从属二主、背叛",
          "valid": true
        },
        {
          "id": "w0355.a2",
          "text": "副手",
          "valid": false
        },
        {
          "id": "w0355.a3",
          "text": "二",
          "valid": false
        },
        {
          "id": "w0355.a4",
          "text": "两次",
          "valid": false
        }
      ]
    },
    {
      "id": "w0356",
      "word": "淹",
      "senses": [
        {
          "id": "w0356.a1",
          "text": "停留、久留",
          "valid": true
        },
        {
          "id": "w0356.a2",
          "text": "淹博",
          "valid": false
        },
        {
          "id": "w0356.a3",
          "text": "淹滞",
          "valid": false
        },
        {
          "id": "w0356.a4",
          "text": "淹没",
          "valid": false
        }
      ]
    },
    {
      "id": "w0357",
      "word": "代序",
      "senses": [
        {
          "id": "w0357.a1",
          "text": "依次更替",
          "valid": true
        },
        {
          "id": "w0357.a2",
          "text": "代表次序",
          "valid": false
        },
        {
          "id": "w0357.a3",
          "text": "世代顺序",
          "valid": false
        },
        {
          "id": "w0357.a4",
          "text": "代替顺序",
          "valid": false
        }
      ]
    },
    {
      "id": "w0358",
      "word": "区区",
      "senses": [
        {
          "id": "w0358.a1",
          "text": "诚挚、专一",
          "valid": true
        },
        {
          "id": "w0358.a2",
          "text": "区域",
          "valid": false
        },
        {
          "id": "w0358.a3",
          "text": "微不足道",
          "valid": false
        },
        {
          "id": "w0358.a4",
          "text": "小、少",
          "valid": false
        }
      ]
    },
    {
      "id": "w0359",
      "word": "森森",
      "senses": [
        {
          "id": "w0359.a1",
          "text": "繁密、阴森的样子",
          "valid": true
        },
        {
          "id": "w0359.a2",
          "text": "众多",
          "valid": false
        },
        {
          "id": "w0359.a3",
          "text": "森严",
          "valid": false
        },
        {
          "id": "w0359.a4",
          "text": "森林",
          "valid": false
        }
      ]
    },
    {
      "id": "w0360",
      "word": "频烦",
      "senses": [
        {
          "id": "w0360.a1",
          "text": "屡次烦劳、频繁请教",
          "valid": true
        },
        {
          "id": "w0360.a2",
          "text": "心中烦闷",
          "valid": false
        },
        {
          "id": "w0360.a3",
          "text": "赞许",
          "valid": false
        },
        {
          "id": "w0360.a4",
          "text": "次数",
          "valid": false
        }
      ]
    },
    {
      "id": "w0361",
      "word": "初",
      "senses": [
        {
          "id": "w0361.a1",
          "text": "最初、开始",
          "valid": true
        },
        {
          "id": "w0361.a2",
          "text": "当初",
          "valid": false
        },
        {
          "id": "w0361.a3",
          "text": "刚刚",
          "valid": false
        },
        {
          "id": "w0361.a4",
          "text": "初一",
          "valid": false
        }
      ]
    },
    {
      "id": "w0362",
      "word": "手",
      "senses": [
        {
          "id": "w0362.a1",
          "text": "亲手（名作状）",
          "valid": true
        },
        {
          "id": "w0362.a2",
          "text": "手动",
          "valid": false
        },
        {
          "id": "w0362.a3",
          "text": "手艺",
          "valid": false
        },
        {
          "id": "w0362.a4",
          "text": "手",
          "valid": false
        }
      ]
    },
    {
      "id": "w0363",
      "word": "抟",
      "senses": [
        {
          "id": "w0363.a1",
          "text": "盘旋而上、乘",
          "valid": true
        },
        {
          "id": "w0363.a2",
          "text": "团",
          "valid": false
        },
        {
          "id": "w0363.a3",
          "text": "抟土",
          "valid": false
        },
        {
          "id": "w0363.a4",
          "text": "抟弄",
          "valid": false
        }
      ]
    }
  ]
};
