window.GLOSSARY = {
  "TCO": {
    "abbr": "TCO",
    "full": {
      "zh": "總持有成本",
      "en": "Total Cost of Ownership",
      "ja": "総保有コスト"
    },
    "definition": {
      "zh": "把購置、融資、能源、維修、保險、稅費、停駛與殘值等成本放在同一期間中評估。",
      "en": "A lifecycle cost view covering purchase, finance, energy, maintenance, insurance, tax, downtime, and residual value.",
      "ja": "購入、金融、エネルギー、整備、保険、税、停止損失、残価を同一期間で見る費用概念。"
    },
    "relation": {
      "zh": "支援商用車能源選型與企業車隊採購判斷。",
      "en": "Supports fleet procurement and energy pathway decisions.",
      "ja": "フリート調達とエネルギー経路判断を支える。"
    },
    "limitation": {
      "zh": "需以真實車隊資料與能源價格校準。",
      "en": "Requires calibration with fleet data and energy prices.",
      "ja": "実フリートデータとエネルギー価格による補正が必要。"
    }
  },
  "AI Agent": {
    "abbr": "AI Agent",
    "full": {
      "zh": "人工智慧代理",
      "en": "Artificial Intelligence Agent",
      "ja": "AIエージェント"
    },
    "definition": {
      "zh": "可依任務流程整理資料、產生草稿、提出風險提示並等待人工覆核的輔助系統。",
      "en": "A task-oriented system that organizes data, drafts outputs, flags risks, and waits for human review.",
      "ja": "データ整理、草稿作成、リスク提示、人による審査を支援するタスク指向システム。"
    },
    "relation": {
      "zh": "用於市場追蹤、TCO草案、售後風險與法規摘要。",
      "en": "Used for market tracking, TCO drafts, service risk, and regulatory summaries.",
      "ja": "市場追跡、TCO草案、サービスリスク、規制要約に用いる。"
    },
    "limitation": {
      "zh": "不可直接等同證據或決策，需來源標記與人工簽核。",
      "en": "Must not be treated as evidence or final decision without sources and review.",
      "ja": "出典と審査なしに証拠や最終判断として扱えない。"
    }
  },
  "FTFR": {
    "abbr": "FTFR",
    "full": {
      "zh": "首次修復率",
      "en": "First Time Fix Rate",
      "ja": "初回修復率"
    },
    "definition": {
      "zh": "車輛首次進廠後一次修復成功的比例。",
      "en": "The share of service cases resolved on the first repair attempt.",
      "ja": "初回入庫時に修理が完了する割合。"
    },
    "relation": {
      "zh": "衡量售後能力與停駛風險。",
      "en": "Measures after-sales capability and downtime risk.",
      "ja": "アフターサービス能力と停止リスクを測る。"
    },
    "limitation": {
      "zh": "需明確定義工單範圍與重複維修期間。",
      "en": "Requires clear work-order scope and repeat-repair window.",
      "ja": "作業範囲と再修理期間の定義が必要。"
    }
  },
  "MTTR": {
    "abbr": "MTTR",
    "full": {
      "zh": "平均修復時間",
      "en": "Mean Time To Repair",
      "ja": "平均修復時間"
    },
    "definition": {
      "zh": "故障或維修工單從進入到完成所需的平均時間。",
      "en": "Average time needed to complete a repair or service case.",
      "ja": "修理または整備案件の完了までに要する平均時間。"
    },
    "relation": {
      "zh": "可轉換為停駛成本與客戶服務承諾。",
      "en": "Can be converted into downtime cost and service commitment.",
      "ja": "停止コストとサービス約束に変換できる。"
    },
    "limitation": {
      "zh": "受到零件、技師、預約與診斷規則影響。",
      "en": "Affected by parts, technicians, scheduling, and diagnostic rules.",
      "ja": "部品、技師、予約、診断規則に左右される。"
    }
  },
  "BEV": {
    "abbr": "BEV",
    "full": {
      "zh": "電池電動車",
      "en": "Battery Electric Vehicle",
      "ja": "バッテリー電気自動車"
    },
    "definition": {
      "zh": "以電池與電動馬達驅動的車輛。",
      "en": "A vehicle powered by a battery and electric motor.",
      "ja": "バッテリーと電動モーターで走行する車両。"
    },
    "relation": {
      "zh": "適合評估固定路線、市區配送與夜間充電場景。",
      "en": "Relevant to fixed-route, urban delivery, and depot charging scenarios.",
      "ja": "固定ルート、都市配送、車庫充電の検討に関わる。"
    },
    "limitation": {
      "zh": "需考慮充電密度、載重、氣候與殘值。",
      "en": "Requires attention to charging density, payload, climate, and residual value.",
      "ja": "充電密度、積載、気候、残価への配慮が必要。"
    }
  },
  "FCV": {
    "abbr": "FCV",
    "full": {
      "zh": "燃料電池車",
      "en": "Fuel Cell Vehicle",
      "ja": "燃料電池車"
    },
    "definition": {
      "zh": "以氫氣與燃料電池系統供電的車輛。",
      "en": "A vehicle powered by hydrogen and a fuel-cell system.",
      "ja": "水素と燃料電池システムで走行する車両。"
    },
    "relation": {
      "zh": "可放入長途、高載重或補能時間敏感場景評估。",
      "en": "Can be assessed for long-haul, heavy-load, or refueling-sensitive missions.",
      "ja": "長距離、高積載、補給時間が重要な用途で検討される。"
    },
    "limitation": {
      "zh": "受加氫設施、氫氣成本與維修能力限制。",
      "en": "Constrained by hydrogen stations, hydrogen cost, and service capability.",
      "ja": "水素ステーション、水素コスト、整備能力に制約される。"
    }
  },
  "NIST AI RMF": {
    "abbr": "NIST AI RMF",
    "full": {
      "zh": "NIST人工智慧風險管理框架",
      "en": "NIST Artificial Intelligence Risk Management Framework",
      "ja": "NIST AIリスク管理フレームワーク"
    },
    "definition": {
      "zh": "用於辨識、管理與治理AI風險的參考框架。",
      "en": "A reference framework for identifying, managing, and governing AI risks.",
      "ja": "AIリスクの特定、管理、ガバナンスの参照枠組み。"
    },
    "relation": {
      "zh": "支援AI Agent來源、覆核與風險提示設計。",
      "en": "Supports source, review, and risk-warning design for AI agents.",
      "ja": "AIエージェントの出典、審査、リスク提示設計を支える。"
    },
    "limitation": {
      "zh": "需轉譯為企業流程與責任配置。",
      "en": "Must be translated into enterprise workflow and accountability.",
      "ja": "企業フローと責任配分への具体化が必要。"
    }
  }
};
