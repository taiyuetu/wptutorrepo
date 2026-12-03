/* ==========================================================================
   CHAC 站点数据（产品目录 / 新闻 / 页面索引）
   型号与分类均取自企业公开产品名录；文案为原创改写。
   ========================================================================== */

window.CHAC = window.CHAC || {};

/* 产品系列 */
CHAC.series = [
  { id: "p",   name: "传奇P系列",  en: "LEGEND P SERIES" },
  { id: "c",   name: "传奇C系列",  en: "LEGEND C SERIES" },
  { id: "47",  name: "CQB47系列",  en: "CQB47 SERIES" },
  { id: "9",   name: "CQB9系列",   en: "CQB9 SERIES" },
  { id: "smart", name: "智能断路器", en: "SMART BREAKERS" },
  { id: "other", name: "其它产品",   en: "MORE PRODUCTS" }
];

/* 产品目录 */
CHAC.products = [
  /* —— 传奇P系列 —— */
  { id: "cqb2-40",  model: "CQB2-40",   name: "小型断路器",     series: "p", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "6A–40A",   breaking: "6kA",  standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb2.svg", featured: true,
    intro: "CQB2-40 适用于交流 50Hz、额定电压 230/400V 的照明与配电线路，为末端回路提供过载与短路保护，是住宅、商业与小型工业配电箱中的基础保护器件。",
    usage: "家庭配电箱、商铺照明回路、小型办公与终端配电。" },
  { id: "cqb2-63",  model: "CQB2-63",   name: "小型断路器",     series: "p", cat: "小型断路器",  poles: "1P·1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "6kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb2.svg", featured: true,
    intro: "CQB2-63 是传奇 P 系列的主力规格，覆盖至 63A 的全电流段，具备清晰的分合位置指示与高操动寿命，兼顾家庭与工业末端配电需求。",
    usage: "住宅总开关、工业末端配电、电动机回路保护（配合附件）。" },
  { id: "cqb2h-63", model: "CQB2H-63",  name: "小型断路器",     series: "p", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "63A 及以下", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb2h.svg", featured: true,
    intro: "CQB2H-63 在 CQB2 基础上将分断能力提升至 10kA，适用于短路电流水平较高的配电场合，为密集布线的现代建筑提供更强的安全性。",
    usage: "城市高层配电、短路容量较大的工业末端。" },
  { id: "cqb2-80",  model: "CQB2-80",   name: "小型断路器",     series: "p", cat: "小型断路器",  poles: "2P·3P·4P", amps: "63A–80A",  breaking: "6kA",  standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb2.svg",
    intro: "CQB2-80 面向 63A–80A 的大电流末端回路，可作为户内总开关或车间干线保护使用。",
    usage: "户型总开关、小型车间干线。" },
  { id: "cqb2-125", model: "CQB2-125",  name: "小型断路器",     series: "p", cat: "小型断路器",  poles: "2P·3P·4P", amps: "80A–125A", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb2h.svg",
    intro: "CQB2-125 覆盖 80A–125A，是小型断路器序列中的大规格型号，常用于楼栋总保护与配电柜进线。",
    usage: "楼宇总保护、配电柜进线开关。" },
  { id: "cqb2le-40", model: "CQB2LE-40", name: "漏电保护断路器", series: "p", cat: "漏电保护断路器", poles: "1P+N·2P·3P·3P+N·4P", amps: "6A–40A", breaking: "6kA", residual: "30/50/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg", featured: true,
    intro: "CQB2LE-40 集过载、短路保护与剩余电流保护于一体，在人体触电或线路漏电超过规定值时快速切断电源，守护人身与设备安全。",
    usage: "家庭插座回路、浴室厨房等潮湿场所、终端配电。" },
  { id: "cqb2hl-63", model: "CQB2HL-63", name: "电子式漏电断路器", series: "p", cat: "漏电保护断路器", poles: "1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "6kA", residual: "30/50/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg", featured: true,
    intro: "CQB2HL-63 采用电子式剩余电流检测，动作灵敏可靠，同时具备过载与短路保护功能，可在正常情况下作为线路不频繁转换之用。",
    usage: "工业、商业、高层与民用住宅等各类场所的漏电防护。" },
  { id: "cqaf2",   model: "CQAF2", name: "辅助开关",   series: "p", cat: "附件", poles: "—", amps: "—", standard: "配套 CQB2 系列", img: "prod-acc.svg",
    intro: "CQAF2 辅助开关随断路器分合同步动作，向远端控制系统反馈回路状态，是自动化监控配电系统的常用信号附件。",
    usage: "远程状态指示、PLC 信号采集。" },
  { id: "cqas2",   model: "CQAS2", name: "报警开关",   series: "p", cat: "附件", poles: "—", amps: "—", standard: "配套 CQB2 系列", img: "prod-acc.svg",
    intro: "CQAS2 报警开关在断路器因故障脱扣时输出报警信号，帮助运维人员第一时间定位故障回路。",
    usage: "故障报警指示、楼宇运维系统。" },
  { id: "cqam2",   model: "CQAM2", name: "分励开关",   series: "p", cat: "附件", poles: "—", amps: "—", standard: "配套 CQB2 系列", img: "prod-acc.svg",
    intro: "CQAM2 分励脱扣器接受远端控制电压信号，实现断路器的远程分闸，广泛用于消防联动与智能配电方案。",
    usage: "消防强切、远程分闸控制。" },
  { id: "cqau2",   model: "CQAU2", name: "过欠压开关", series: "p", cat: "附件", poles: "—", amps: "—", standard: "配套 CQB2 系列", img: "prod-acc.svg",
    intro: "CQAU2 过欠压保护器实时监测线路电压，在电压过高或过低时自动切断并可在电压恢复后延时闭合，保护家用电器与电机设备。",
    usage: "家用总回路过欠压保护。" },
  { id: "cqax2",   model: "CQAX2", name: "分励+辅助开关", series: "p", cat: "附件", poles: "—", amps: "—", standard: "配套 CQB2 系列", img: "prod-acc.svg",
    intro: "CQAX2 将分励脱扣与辅助触点功能集成于同一附件，节省配电箱内安装空间，简化二次接线。",
    usage: "空间受限的智能配电箱、消防联动回路。" },

  /* —— 传奇C系列 —— */
  { id: "cqb5-63",  model: "CQB5-63",  name: "小型断路器",     series: "c", cat: "小型断路器",  poles: "1P·1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "6kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb5.svg", featured: true,
    intro: "CQB5-63 是传奇 C 系列的经典规格，结构紧凑、模数化设计，为现代家用与商用配电提供可靠保护。",
    usage: "家庭与商用终端配电。" },
  { id: "cqb5-100", model: "CQB5-100", name: "小型断路器",     series: "c", cat: "小型断路器",  poles: "2P·3P·4P", amps: "63A–100A", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb5.svg",
    intro: "CQB5-100 面向大电流终端配电场景，具备更高分断能力与更强的耐操动性能。",
    usage: "楼栋进线、商业配电总保护。" },
  { id: "cqb5h-125", model: "CQB5H-125", name: "小型断路器",   series: "c", cat: "小型断路器",  poles: "2P·3P·4P", amps: "80A–125A", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb5.svg",
    intro: "CQB5H-125 为 C 系列大规格型号，适用于干线保护与配电柜进线等高要求场合。",
    usage: "配电柜进线、干线保护。" },
  { id: "cqb30a-40", model: "CQB30a-40", name: "小型断路器",  series: "c", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "6A–40A", breaking: "6kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb5.svg",
    intro: "CQB30a-40 以更紧凑的机身提供完整的过载与短路保护，适合高密度安装的终端箱。",
    usage: "高密度终端配电箱。" },
  { id: "cqb5al-63", model: "CQB5aL-63", name: "漏电保护断路器", series: "c", cat: "漏电保护断路器", poles: "1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "6kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg",
    intro: "CQB5aL-63 在紧凑结构中集成剩余电流保护，为末端回路提供触电与漏电防护。",
    usage: "住宅插座回路、潮湿场所。" },
  { id: "cqb30al-40", model: "CQB30aL-40", name: "漏电保护断路器", series: "c", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "6A–40A", breaking: "6kA", residual: "30mA", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg",
    intro: "CQB30aL-40 以 30mA 快速动作守护人身安全，机身紧凑，适合家庭插座与浴室回路。",
    usage: "家庭插座、浴室回路。" },
  { id: "cqb5ln-63r", model: "CQB5Ln-63R", name: "漏电保护断路器", series: "c", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "63A 及以下", breaking: "6kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg",
    intro: "CQB5Ln-63R 采用电子式检测线路，具备更高的漏电动作灵敏度与一致性。",
    usage: "对漏电灵敏度要求较高的末端回路。" },
  { id: "cqb5ln-63", model: "CQB5Ln-63", name: "漏电保护断路器", series: "c", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "63A 及以下", breaking: "6kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg",
    intro: "CQB5Ln-63 为电磁式漏电保护型号，无需辅助电源即可动作，可靠性高。",
    usage: "重要回路漏电保护。" },
  { id: "cqd4-100", model: "CQD4-100", name: "小型隔离开关", series: "c", cat: "小型隔离开关", poles: "2P·3P·4P", amps: "80A–100A", standard: "GB/T 14048.3 / IEC 60947-3", img: "prod-isolator.svg",
    intro: "CQD4-100 小型隔离开关提供清晰的触头分离状态指示，用于检修隔离与电源切换。",
    usage: "检修隔离、进线隔离。" },

  /* —— CQB47系列 —— */
  { id: "cqb47-63", model: "CQB47-63", name: "小型断路器",     series: "47", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "6A–63A", breaking: "6kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb47.svg", featured: true,
    intro: "CQB47-63 是成熟稳定的经典平台产品，以一致的制造品质服务于全球配电市场。",
    usage: "住宅与轻工业终端配电。" },
  { id: "cqb47b-100", model: "CQB47B-100", name: "小型断路器", series: "47", cat: "小型断路器", poles: "2P·3P·4P", amps: "63A–100A", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb47.svg",
    intro: "CQB47B-100 面向大电流终端保护，具备 10kA 分断能力，适应更高短路容量的场合。",
    usage: "楼宇总保护、干线配电。" },
  { id: "cqb30-32", model: "CQB30-32", name: "小型断路器",     series: "47", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "6A–32A", breaking: "6kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb47.svg",
    intro: "CQB30-32 以 32A 及以下电流段为主，机身紧凑，适合作为照明与小功率回路的终端保护。",
    usage: "照明回路、小功率末端。" },
  { id: "cqb47leii-32", model: "CQB47LEII-32", name: "漏电保护断路器", series: "47", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "6A–32A", breaking: "6kA", residual: "30mA", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg",
    intro: "CQB47LEII-32 在紧凑模数内提供漏电保护，广泛用于家庭插座与卫浴等潮湿回路。",
    usage: "住宅插座回路。" },
  { id: "cqb47le-63", model: "CQB47LE-63", name: "漏电保护断路器", series: "47", cat: "漏电保护断路器", poles: "1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "6kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg",
    intro: "CQB47LE-63 覆盖全电流段的漏电保护需求，兼顾过载与短路保护功能。",
    usage: "终端配电漏电保护。" },
  { id: "cqb30l-32", model: "CQB30L-32", name: "漏电保护断路器", series: "47", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "6A–32A", breaking: "6kA", residual: "30mA", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2le.svg",
    intro: "CQB30L-32 以 30mA 灵敏动作提供人身安全防护，适合家庭与商用潮湿环境。",
    usage: "卫浴、厨房回路。" },
  { id: "cqd2-100", model: "CQD2-100", name: "小型隔离开关", series: "47", cat: "小型隔离开关", poles: "2P·3P·4P", amps: "80A–100A", standard: "GB/T 14048.3 / IEC 60947-3", img: "prod-isolator.svg",
    intro: "CQD2-100 提供可靠的电源隔离与明显的分断指示，是配电系统检修维护的基础器件。",
    usage: "进线隔离、检修维护。" },

  /* —— CQB9系列 —— */
  { id: "cqb9a-63", model: "CQB9a-63", name: "小型断路器",     series: "9", cat: "小型断路器",  poles: "1P·2P·3P·4P", amps: "6A–63A", breaking: "10kA", standard: "GB/T 10963.1 / IEC 60898-1", img: "prod-cqb9.svg", featured: true,
    intro: "CQB9a-63 以 10kA 高分断能力著称，在同等体积下提供更强的短路保护裕度。",
    usage: "短路容量较高的终端配电。" },
  { id: "cqb9al-40", model: "CQB9aL-40", name: "漏电保护断路器", series: "9", cat: "漏电保护断路器", poles: "1P+N·2P", amps: "6A–40A", breaking: "10kA", residual: "30mA", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg",
    intro: "CQB9aL-40 将高分断能力与 30mA 漏电保护结合，为末端回路提供双重保障。",
    usage: "家用插座与潮湿回路。" },
  { id: "cqb9al-63", model: "CQB9aL-63", name: "漏电保护断路器", series: "9", cat: "漏电保护断路器", poles: "1P+N·2P·3P·3P+N·4P", amps: "63A 及以下", breaking: "10kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg",
    intro: "CQB9aL-63 覆盖至 63A 的漏电保护规格，适用于商业与工业终端的高要求场合。",
    usage: "商业与工业末端。" },
  { id: "cqb91l-40", model: "CQB91L-40", name: "漏电保护断路器", series: "9", cat: "漏电保护断路器", poles: "2P·4P", amps: "6A–40A", breaking: "10kA", residual: "30/100/300mA 可选", standard: "GB/T 16917.1 / IEC 61009-1", img: "prod-cqb2hl.svg",
    intro: "CQB91L-40 面向 2P/4P 回路的漏电保护需求，运行稳定，动作可靠。",
    usage: "三相末端回路漏电保护。" },

  /* —— 智能断路器 —— */
  { id: "cqb7r-125", model: "CQB7R-125", name: "费控电能表外置断路器（18cm）", series: "smart", cat: "智能断路器", poles: "1P+N·2P", amps: "63A–125A", standard: "与费控电能表配套", img: "prod-smart.svg", featured: true,
    intro: "CQB7R-125（18cm）与费控电能表配套使用，支持远程分合闸与费控联动，是智能用电管理的执行单元。",
    usage: "智能电表配套、费控管理。" },
  { id: "cqb9r-125", model: "CQB9R-125", name: "费控电能表外置断路器（27cm）", series: "smart", cat: "智能断路器", poles: "2P·3P·4P", amps: "63A–125A", standard: "与费控电能表配套", img: "prod-smart.svg", featured: true,
    intro: "CQB9R-125（27cm）面向多相费控场景，提供可靠的远程分合闸执行与清晰的机构状态指示。",
    usage: "三相费控、智能台区改造。" },

  /* —— 其它产品 —— */
  { id: "cqm3",    model: "CQM3",   name: "塑壳断路器",     series: "other", cat: "塑壳断路器", poles: "3P·4P", amps: "至 630A", standard: "GB/T 14048.2 / IEC 60947-2", img: "prod-mccb.svg", featured: true,
    intro: "CQM3 系列塑壳断路器覆盖至 630A，为配电干线与设备保护提供过载、短路保护，是工业与建筑配电的中坚产品。",
    usage: "配电干线、电机保护、馈电回路。" },
  { id: "cqm3e",   model: "CQM3E",  name: "电子式塑壳断路器", series: "other", cat: "塑壳断路器", poles: "3P·4P", amps: "至 630A", standard: "GB/T 14048.2 / IEC 60947-2", img: "prod-mccb.svg",
    intro: "CQM3E 采用电子式脱扣器，保护参数整定更灵活，可满足更精细的配电保护策略。",
    usage: "要求精细整定的工业配电。" },
  { id: "cqm3l",   model: "CQM3L",  name: "塑壳漏电断路器", series: "other", cat: "塑壳断路器", poles: "3P·4P", amps: "至 630A", standard: "GB/T 14048.2 / IEC 60947-2", img: "prod-mccb.svg",
    intro: "CQM3L 在塑壳平台基础上集成剩余电流保护，适用于干线级漏电防护。",
    usage: "干线漏电防护、总保护。" },
  { id: "cqy2",    model: "CQY2",   name: "电涌保护器",     series: "other", cat: "其它产品", poles: "1P–4P", amps: "—", standard: "GB/T 18802.1 / IEC 61643-11", img: "prod-spd.svg",
    intro: "CQY2 电涌保护器用于泄放雷击与操作过电压，保护后端敏感电子设备。",
    usage: "配电系统电涌防护。" },
  { id: "cqp7",    model: "CQP7",   name: "插座",           series: "other", cat: "其它产品", poles: "—", amps: "10A/16A", standard: "GB/T 2099.1", img: "prod-socket.svg",
    intro: "CQP7 系列插座以可靠接触与阻燃材料为日常用电提供安全的取电接口。",
    usage: "家庭与办公末端取电。" },
  { id: "cqp20",   model: "CQP20",  name: "插座",           series: "other", cat: "其它产品", poles: "—", amps: "10A/16A", standard: "GB/T 2099.1", img: "prod-socket.svg",
    intro: "CQP20 系列插座提供多种安装形式与位数组合，满足不同场景的配电需要。",
    usage: "商业与工业末端取电。" },
  { id: "cqil6",   model: "CQIL6",  name: "指示灯",         series: "other", cat: "其它产品", poles: "—", amps: "—", standard: "GB/T 14048.5", img: "prod-indicator.svg",
    intro: "CQIL6 指示灯用于配电柜与设备面板的状态显示，发光均匀、寿命长。",
    usage: "配电柜状态指示。" },
  { id: "cqbe3",   model: "CQBE3",  name: "电铃",           series: "other", cat: "其它产品", poles: "—", amps: "—", standard: "—", img: "prod-bell.svg",
    intro: "CQBE3 电铃用于生产与办公场所的声响信号提示。",
    usage: "声响信号提示。" },
  { id: "cqmg03",  model: "CQMG03", name: "接线盒",         series: "other", cat: "其它产品", poles: "—", amps: "—", standard: "—", img: "prod-box.svg",
    intro: "CQMG03 接线盒为线路分接提供安全可靠的防护壳体。",
    usage: "线路分接防护。" }
];

/* 系列下的子分类 */
CHAC.cats = {
  "p": ["小型断路器", "漏电保护断路器", "附件"],
  "c": ["小型断路器", "漏电保护断路器", "小型隔离开关"],
  "47": ["小型断路器", "漏电保护断路器", "小型隔离开关"],
  "9": ["小型断路器", "漏电保护断路器"],
  "smart": ["智能断路器"],
  "other": ["塑壳断路器", "其它产品"]
};

/* 新闻 */
CHAC.news = [
  {
    id: "cqm6-mccb", cat: "产品动态", date: "2026-02-02",
    title: "精悍守护 灵活配置 ┃ 创奇电气CQM6系列塑壳断路器",
    excerpt: "在电力系统的末级保护与灵活控制中，塑壳断路器扮演着至关重要的角色。它体积精巧却责任重大，是构建安全配电系统的关键一环。",
    img: "news-cqm6.svg",
    body: [
      "在电力系统的末级保护与灵活控制中，塑壳断路器扮演着至关重要的角色。它体积精巧却责任重大，是构建安全配电系统的关键一环。创奇电气 CQM6 系列塑壳断路器正是围绕「精悍守护、灵活配置」这一目标打造的产品。",
      "CQM6 系列以紧凑的机身提供可靠的过载与短路保护，脱扣特性稳定一致，分合闸操作清晰有力。无论是配电柜的馈电回路，还是建筑干线的末端保护，CQM6 都能以灵活的极数与电流规格组合，匹配不同的配电架构。",
      "在制造端，CQM6 与全系列塑壳产品共享创奇电气自动化产线的高一致性标准：关键零部件自主设计研发，注塑、冲压、点焊等工序的自动化加工能力持续提升，让每一台出厂产品都经得起现场长时间的运行考验。",
      "灵活，不止于参数。CQM6 可配套多种附件与接口方案，方便成套厂与工程用户按项目需求组合配置。面对楼宇、工业、基础设施等多样化场景，它以扎实的基本功与灵活的适应性，成为系统末级保护的可靠之选。"
    ]
  },
  {
    id: "brics-case-2026", cat: "荣誉喜报", date: "2026-05-26",
    title: "喜报 | 创奇电气入选工信部《2026金砖国家产业合作案例集》项目",
    excerpt: "近日，工业和信息化部国际经济技术合作中心完成《2026 金砖国家产业合作案例集》入选名单公示，创奇电气项目成功入选。",
    img: "news-brics.svg",
    body: [
      "近日，工业和信息化部国际经济技术合作中心完成《2026 金砖国家产业合作案例集》入选名单公示，浙江创奇电气股份有限公司「中低压电气产业科技创新与高端市场合作示范案例」成功入选。",
      "金砖国家产业合作案例集由工业和信息化部国际经济技术合作中心组织遴选，聚焦产业科技创新与国际合作的标杆实践。此次入选，是对创奇电气多年来深耕低压电气领域、坚持自主创新并积极开拓国际市场的又一次认可。",
      "多年来，创奇电气将超过 5% 的销售收入投入新产品研发，主导产品小型断路器年产量突破一亿极，产品通过 CCC、CE、CB 等多项国际认证，销售网络覆盖欧盟、南美、俄罗斯等独联体国家、中东及东南亚等 30 余个国家和地区。",
      "面向金砖国家等新兴市场，创奇电气将持续以精益智造与本地化服务能力，与全球伙伴共建安全、可靠的用电环境，让中国智造在国际舞台彰显实力与风采。"
    ]
  },
  {
    id: "digital-transformation-case", cat: "荣誉喜报", date: "2026-04-18",
    title: "喜报 | 创奇电气入选浙江省制造业数字化转型典型案例",
    excerpt: "浙江省制造业数字化转型典型案例名单公布，创奇电气凭借数字化车间与精益智造实践成功入选。",
    img: "news-digital.svg",
    body: [
      "浙江省制造业数字化转型典型案例名单正式公布，创奇电气凭借在数字化车间建设与精益智造方面的扎实实践成功入选。",
      "作为行业领先的智能制造企业，创奇电气拥有专业数字化车间与多条全自动生产线，90% 的生产工序实现全自动化，其中 60% 的自动化生产设备为自主研发制造。随着注塑、冲压、点焊等车间自动化设备的持续投入，各产品零部件的自动化加工能力已超过 98%。",
      "数字化转型带来的不只是效率。生产数据的实时采集与追溯，让质量管理从「事后检验」走向「过程控制」，也让交期与品质同时变得可预期。",
      "未来，创奇电气将继续沿着数字化、智能化的路径深耕，把「厚德向善，精益创新」的经营理念落实为可持续的制造竞争力。"
    ]
  },
  {
    id: "wzu-cooperation", cat: "企业动态", date: "2026-03-26",
    title: "创奇电气与温州大学电气与电子工程学院联合共建签约暨捐赠仪式圆满举行",
    excerpt: "创奇电气与温州大学电气与电子工程学院举行联合共建签约暨捐赠仪式，双方将在人才培养与技术研发方面展开深度合作。",
    img: "news-wzu.svg",
    body: [
      "创奇电气与温州大学电气与电子工程学院联合共建签约暨捐赠仪式圆满举行。双方将围绕人才培养、实习实训与技术研发展开深度合作，共建产学研协同平台。",
      "依托「中国电器之都」的产业土壤，此次合作让高校的科研力量与企业的工程化能力直接对接：学生走进真实的智能制造产线，企业面向前沿课题获得持续的智力支持。",
      "签约仪式上，双方代表共同为联合共建平台揭牌，并就后续课题方向、奖学金设立与实训基地建设达成一致。",
      "创奇电气始终相信，行业的未来属于扎实的人才梯队。以此次合作为起点，企业将持续投入教育与研发的「双向奔赴」，为低压电气行业储备更多新生力量。"
    ]
  },
  {
    id: "safety-month-2026", cat: "企业动态", date: "2026-06-16",
    title: "人人讲安全 个个会应急——创奇电气扎实开展2026年安全生产月系列活动",
    excerpt: "围绕「人人讲安全、个个会应急」主题，创奇电气开展安全生产月系列活动，将安全意识落实到每个岗位与每道工序。",
    img: "news-safety.svg",
    body: [
      "六月是全国安全生产月。围绕「人人讲安全、个个会应急」主题，创奇电气开展了贯穿全月的安全生产系列活动，把安全意识落实到每个岗位、每道工序。",
      "活动期间，公司组织了全员安全培训、消防与应急疏散演练、安全隐患排查整改等专项工作，车间一线员工全员参与应急技能实操考核。",
      "作为低压电器的制造者，创奇电气对「安全」二字有着超出车间围墙的理解——每一台出厂的断路器，都承载着千家万户的用电安全。对内的严格，正是对外的负责。",
      "安全生产没有终点。公司将持续以体系化的管理（ISO 9001、ISO 14001、ISO 45001、ISO 50001）守住质量与安全的底线，让精益智造建立在最牢固的安全基石之上。"
    ]
  },
  {
    id: "listing-research-visit", cat: "企业动态", date: "2026-07-02",
    title: "戴旭强调研企业上市工作",
    excerpt: "调研组走进创奇电气生产车间与展厅，详细了解企业经营发展与上市筹备情况，鼓励企业以资本市场助力精益智造升级。",
    img: "news-visit.svg",
    body: [
      "调研组一行走进创奇电气生产车间与企业展厅，实地了解公司的智能制造产线、产品体系与经营发展情况，并就上市筹备工作进行专题调研。",
      "调研组详细询问了企业在研发投入、自动化改造、市场开拓等方面的进展，对创奇电气专注低压电气领域三十年、主导产品小型断路器年产量突破一亿极的发展成绩给予肯定。",
      "调研组鼓励企业用好资本市场工具，以规范化治理与信息披露为抓手，把精益智造的功课做扎实，稳步行进在高质量发展轨道上。",
      "创奇电气表示，将以调研为契机，进一步完善治理结构，聚焦主业、深耕创新，以更长远的视野谋划企业发展。"
    ]
  }
];

/* 企业优势 / 解决方案 */
CHAC.solutions = [
  {
    id: "rd", tag: "企业优势", title: "高级研发设计",
    excerpt: "以平台化产品开发兼顾质量与进度，独立的技术研究构建核心技术体系，瞄准国际先进水平同步研发。",
    img: "sol-rd.svg"
  },
  {
    id: "smart", tag: "企业优势", title: "精益智能制造",
    excerpt: "专业数字化车间与全自动产线，90% 生产工序自动化，60% 自动化设备自主研发制造，核心零部件自主设计研发。",
    img: "sol-smart.svg"
  },
  {
    id: "supply", tag: "企业优势", title: "供应链与服务保障",
    excerpt: "完善的供应链网络灵活而高效，采购、运输、制造与库存实时透明，以高质量与交付标准服务全球客户。",
    img: "sol-supply.svg"
  }
];

/* 画廊 */
CHAC.gallery = [
  { img: "gal-facade.svg",  cat: "厂区园区", title: "创奇电气工业园" },
  { img: "gal-workshop.svg", cat: "智能制造", title: "数字化装配车间" },
  { img: "gal-smt.svg",     cat: "智能制造", title: "自动化生产线" },
  { img: "gal-inject.svg",  cat: "智能制造", title: "精密注塑工序" },
  { img: "gal-lab.svg",     cat: "检测实验", title: "产品检测实验中心" },
  { img: "gal-cqc.svg",     cat: "检测实验", title: "寿命与通断试验台" },
  { img: "gal-expo.svg",    cat: "展会活动", title: "国际电气展会现场" },
  { img: "gal-products.svg", cat: "产品系列", title: "终端电器产品族" },
  { img: "gal-smart.svg",   cat: "产品系列", title: "费控智能断路器" }
];

/* 页面索引（站内搜索用） */
CHAC.pages = [
  { url: "index.html",        cat: "页面", title: "网站首页",   desc: "浙江创奇电气股份有限公司——低压电气精益智造专家，专注低压电器领域三十年。", keys: "首页 home 创奇 chc 低压电器 断路器" },
  { url: "products.html",     cat: "页面", title: "产品中心",   desc: "小型断路器、漏电保护断路器、塑壳断路器、智能断路器、隔离开关与附件等全系列低压电器产品。", keys: "产品 产品中心 products 断路器 系列" },
  { url: "about.html",        cat: "页面", title: "关于我们",   desc: "始建于 1995 年，国家级专精特新「小巨人」企业，小型断路器年产量突破一亿极。", keys: "关于 公司简介 企业 历史 1995 小巨人 高新技术" },
  { url: "faq.html",          cat: "页面", title: "常见问题",   desc: "产品选型、认证与出口、合作服务等常见问题解答。", keys: "faq 常见问题 问题 解答 认证 出口 选型" },
  { url: "contact.html",      cat: "页面", title: "联系我们",   desc: "电话 0577-27888888，邮箱 marketing@chac.cc，浙江省温州市乐清市北白象镇沙洪路18号。", keys: "联系 电话 邮箱 地址 contact 0577 咨询 询价" },
  { url: "news.html",         cat: "页面", title: "媒体中心",   desc: "企业动态、荣誉喜报与产品资讯。", keys: "新闻 资讯 媒体 center news 动态" },
  { url: "gallery.html",      cat: "页面", title: "企业相册",   desc: "园区厂区、智能制造、检测实验与展会活动现场。", keys: "相册 图片 gallery 车间 展会 工厂" },
  { url: "search.html",       cat: "页面", title: "站内搜索",   desc: "搜索产品、新闻与页面内容。", keys: "搜索 search 查找" },
  { url: "about.html#culture", cat: "页面", title: "企业文化",  desc: "使命：让安全用电步入智慧时代；愿景：国际领先的低压电气精益智造专家；价值观：厚德向善，精益创新。", keys: "使命 愿景 价值观 文化" }
];

/* 生成产品/新闻详情页的索引 */
CHAC.productIndex = CHAC.products.map(p => ({
  url: "product/" + p.id + ".html",
  cat: "产品",
  title: p.model + " " + p.name,
  desc: p.intro,
  keys: [p.model, p.name, p.cat, (CHAC.series.find(s => s.id === p.series) || {}).name, p.amps, p.poles].filter(Boolean).join(" ")
}));

CHAC.newsIndex = CHAC.news.map(n => ({
  url: "news/" + n.id + ".html",
  cat: "新闻",
  title: n.title,
  desc: n.excerpt,
  keys: [n.title, n.cat, n.date].join(" ")
}));

/* 搜索索引汇总（子目录页面会修正相对路径） */
CHAC.searchIndex = [].concat(CHAC.pages, CHAC.productIndex, CHAC.newsIndex);
