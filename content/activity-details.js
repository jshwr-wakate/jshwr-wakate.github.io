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
        "body": "6月23日のオンライン打合せでは、自己紹介と研究室紹介の後、班ごとに見学コースについて意見を交わしました。",
        "en": "At the online meeting on 23 June, members introduced themselves and their laboratories and discussed possible field-trip routes in groups."
      },
      {
        "icon": "camera",
        "title": "9/13｜見学・シェア会",
        "enTitle": "13 September · Visits and sharing",
        "body": "9月13日は3班に分かれて見学しました。17時の共有会では、別の分野とも関わりがありそうな場面を写した写真を持ち寄り、気づいたことを話し合いました。",
        "en": "The three groups met at 17:00 after their visits. They shared photos of things they thought might also interest people in the other disciplines and discussed what they had noticed."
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
    "visualLabel": "MEETING RECORD",
    "visualText": "自己紹介と対話の2時間。",
    "red": true,
    "sourceNote": "2026年11月27日の公開用議事録に基づく開催記録です。"
  },
  "study-2027": {
    "visual": "03–08",
    "visualLabel": "STUDY SESSIONS",
    "visualText": "3月は農学、5月は気象、8月は治水。",
    "sourceNote": "開催時刻はすべて日本時間です。"
  },
  "slack-guide": {
    "visual": "Hello!",
    "visualLabel": "STAY CONNECTED",
    "visualText": "近況も、質問も、次のアイデアも。"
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
  "archive-2025": {
    "visual": "2025",
    "visualLabel": "OFFICIAL REPORT",
    "visualText": "合同勉強会と秋田での現地見学。",
    "source": "https://www.jstage.jst.go.jp/article/jjshwr/39/2/39_39.181/_article/-char/ja/",
    "sourceLabel": "公式活動報告を読む",
    "sourceNote": "池本敦哉ほか「水文・水資源学会若手会：2025年度の活動報告」（水文・水資源学会誌39巻2号、181–185頁、2026年掲載）をもとに紹介しています。対象は2025年度の活動です。"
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
