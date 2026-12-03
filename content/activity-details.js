// 既存記事固有の企画図・資料・英語表示等を補うデータ。通常の記事追加は index.html で行います。
const activityDetails = {
  "gifu-2026": {
    "relatedIds": [
      "online-2026-05-15",
      "online-2026-05-21"
    ],
    "discussion": [
      {
        "icon": "meeting",
        "title": "6/23｜オンライン打合せ",
        "enTitle": "23 June · Online planning",
        "body": "2026年6月23日にオンラインで打合せ。自己紹介・研究室紹介の資料を持ち寄り、班別の意見交換で行程と準備の分担を整理しました。",
        "en": "An online meeting on 23 June 2026 brought together personal and laboratory introductions. Group discussions organized routes and preparation responsibilities."
      },
      {
        "icon": "map",
        "title": "開催前｜準備を持ち寄る",
        "enTitle": "Before the visit · Preparing together",
        "body": "打合せ後は共有資料へ記録を追記。担当ごとに行程案・案内・申込フォームを整え、施設の受入条件や移動時間を相互に確認しました。",
        "en": "The meeting notes were added to shared materials. Organizers refined routes, event information and registration questions, checking facility conditions and travel times."
      },
      {
        "icon": "camera",
        "title": "9/13｜見学・シェア会",
        "enTitle": "13 September · Visits and sharing",
        "body": "3班で見学し、17時に写真と気づきを共有。他の2分野とのつながりを探す写真課題や、申込時に集めた研究・関心の紹介を交流につなげました。",
        "en": "Three groups visited the sites and shared photos and observations at 17:00. A photo task and introductions collected during registration encouraged cross-disciplinary dialogue."
      },
      {
        "icon": "report",
        "title": "開催後｜記録を次の活動へ",
        "enTitle": "Afterwards · Recording and continuing",
        "body": "見学先や当日の写真、議論の記録を開催報告に整理。次の企画・運営への参加も呼びかけ、勉強会や次の現地活動につなげています。",
        "en": "Site visits, photos and discussion notes were organized into an activity report. Participants were also invited to help organize future study sessions and field activities."
      }
    ],
    "sourceNote": "当日の写真と開催記録をもとに紹介しています。"
  },
  "online-2026-05-15": {
    "visual": "05.15",
    "visualLabel": "STUDY SESSION 1",
    "recordScreen": true,
    "visualText": "自己紹介・研究室紹介から、交流へ。",
    "relatedIds": [
      "online-2026-05-21",
      "gifu-2026"
    ],
    "sourceNote": "当時の開催記録と紹介資料をもとに要約しています。"
  },
  "online-2026-05-21": {
    "visual": "05.21",
    "visualLabel": "STUDY SESSION 2",
    "visualText": "自己紹介・研究室紹介から、交流へ。",
    "relatedIds": [
      "online-2026-05-15",
      "gifu-2026"
    ],
    "sourceNote": "当時の開催記録と紹介資料をもとに要約しています。"
  },
  "online-2026": {
    "visual": "11.27",
    "visualLabel": "NEXT MEETING",
    "visualText": "自己紹介と対話の2時間。",
    "red": true,
    "calendar": "assets/young-water-20261127.ics",
    "sourceNote": "参加URLと活動記録・会合案内は、下の欄から開けます。参加申込は受付状態をご確認ください。"
  },
  "study-2027": {
    "visual": "02–03",
    "visualLabel": "STUDY SESSIONS",
    "visualText": "農学から、5月の気象・8月の土木へ。",
    "sourceNote": "開催時期・順序は現在の計画です。具体的な開催日・参加方法はまだ確定していません。"
  },
  "slack-guide": {
    "visual": "Hello!",
    "visualLabel": "STAY CONNECTED",
    "visualText": "近況も、質問も、次のアイデアも。",
    "sourceNote": "このサイトからSlackへの自動登録や招待送信は行いません。"
  },
  "hakodate-2027": {
    "sourceNote": "日程・訪問先は未確定です。参加費・旅費支援は未定、受付状況は下の参加案内でご確認ください。",
    "plan": {
      "chips": [
        {
          "icon": "meeting",
          "value": "2027.8.31",
          "label": "日程案"
        },
        {
          "icon": "collaboration",
          "value": "30人",
          "label": "定員案"
        },
        {
          "icon": "dialogue",
          "value": "5班",
          "label": "分野混合"
        }
      ],
      "visits": [
        {
          "icon": "cloud",
          "title": "函館地方気象台",
          "caption": "気象観測・防災情報"
        },
        {
          "icon": "rice",
          "title": "道南農業試験場",
          "caption": "作物・土壌・水分"
        },
        {
          "icon": "river",
          "title": "亀田川の治水施設",
          "caption": "河川・施設管理"
        }
      ],
      "flow": [
        {
          "icon": "map",
          "time": "8:15",
          "title": "集合",
          "caption": "函館駅"
        },
        {
          "icon": "bus",
          "time": "午前〜午後",
          "title": "共通見学",
          "caption": "大型バスで3か所"
        },
        {
          "icon": "presentation",
          "time": "15:15",
          "title": "討議・共有",
          "caption": "サン・リフレ函館"
        }
      ]
    }
  },
  "archive-2024": {
    "visual": "2024",
    "visualLabel": "OFFICIAL REPORT",
    "visualText": "現地見学と研究交流の記録。",
    "source": "https://www.jstage.jst.go.jp/article/jjshwr/38/3/38_38.201/_article/-char/ja/",
    "sourceLabel": "公式活動報告を読む",
    "sourceNote": "当時のメンバーによる取り組みを、水文・水資源学会誌の2023–2024期活動報告（2025年掲載）から紹介しています。"
  },
  "archive-2023": {
    "visual": "2023",
    "visualLabel": "OFFICIAL REPORT",
    "visualText": "雲仙普賢岳の防災と、諫早湾干拓。",
    "source": "https://www.jstage.jst.go.jp/article/jjshwr/37/1/37_37.74/_article/-char/ja/",
    "sourceLabel": "公式活動報告を読む",
    "sourceNote": "当時のメンバーによる取り組みを、水文・水資源学会誌の2022–2023期活動報告から紹介しています。"
  },
  "archive-2021": {
    "visual": "2020—21",
    "visualLabel": "OFFICIAL REPORT",
    "visualText": "研究発表、博士論文、キャリア交流。",
    "source": "https://www.jstage.jst.go.jp/article/jjshwr/35/4/35_35.288/_article/-char/ja/",
    "sourceLabel": "公式活動報告を読む",
    "sourceNote": "当時のメンバーがつないだ交流を、水文・水資源学会誌の2019–2021期活動報告から紹介しています。"
  },
  "archive-2019": {
    "visual": "2019",
    "visualLabel": "OFFICIAL REPORT",
    "visualText": "排水機場と湖沼をめぐる見学会。",
    "source": "https://www.jstage.jst.go.jp/article/jjshwr/33/3/33_122/_article/-char/ja/",
    "sourceLabel": "公式活動報告を読む",
    "sourceNote": "当時のメンバーによる見学と交流を、水文・水資源学会誌の2018–2019期活動報告から紹介しています。"
  }
};
