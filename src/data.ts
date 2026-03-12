export interface StandardPembelajaran {
  code: string;
  description: string;
}

export interface StandardKandungan {
  code: string;
  description: string;
  pembelajaran: StandardPembelajaran[];
}

export interface Unit {
  id: number;
  name: string;
  theme: string;
  standards: string[]; // Codes of SK
}

export interface RPTWeek {
  week: number;
  theme: string;
  unit: string;
  sk: string[];
  sp: string[];
}

export const DSKP_DATA_YEAR_1: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mokinongou om mongintutun tuni pimato.",
    pembelajaran: [
      { code: "1.1.1", description: "Mokinongou om mongintutun tuni pimato." },
      { code: "1.1.2", description: "Mokinongou om mongintutun tuni vokal om konsonan." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Mamarait boros di kitoonuan." },
      { code: "1.2.2", description: "Mamarait boros miampai momoguno kopomoroitan di kotunud." }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Mambasa' boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.1.1", description: "Mambasa' pimato." },
      { code: "2.1.2", description: "Mambasa' boros." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Monuat pimato om boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat pimato." },
      { code: "3.1.2", description: "Monuat boros." }
    ]
  }
};

export const DSKP_DATA_YEAR_2: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mongintutun tuni boros.",
    pembelajaran: [
      { code: "1.1.1", description: "Popisuai tuni pimato (i) konsonan (ii) vokal" },
      { code: "1.1.2", description: "Monoinu' pomoroitan boros montok popitongkiad putul boros." },
      { code: "1.1.3", description: "Popisuai pomoroitan montok boros di kutuni." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan om loyuk di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Minsingumbal mamarait tuni pimato." },
      { code: "1.2.2", description: "Popolombus boros tumanud putul boros." },
      { code: "1.2.3", description: "Popolombus boros tumanud tuni pimato di kotunud montok boros di kipimato." }
    ]
  },
  "1.3": {
    code: "1.3",
    description: "Manahang om manahak tisuli' kumaa koilaan di norongou.",
    pembelajaran: [
      { code: "1.3.1", description: "Monginomot koilaan di orongou." },
      { code: "1.3.2", description: "Momili' koilaan di norongou." },
      { code: "1.3.3", description: "Momoguno peta pomusarahan montok monimung koilaan." },
      { code: "1.3.4", description: "Popoboros woyoo' toluud id teks." }
    ]
  },
  "1.4": {
    code: "1.4",
    description: "Popolombus kawagu koilaan di norongou toi ko' nokito.",
    pembelajaran: [
      { code: "1.4.1", description: "Mongulud gambal miampai popoilo kawagu koilaan di norongou." },
      { code: "1.4.2", description: "Papatandan koilaan miampai popoilo kawagu ponuhuan di norongou." },
      { code: "1.4.3", description: "Momogonop peta pomusarahan miampai popoilo kawagu koilaan di norongou." }
    ]
  },
  "1.5": {
    code: "1.5",
    description: "Mikomunikasi momoguno boros di kotunud, ayat di agramatis om kobooboroso di olinuud.",
    pembelajaran: [
      { code: "1.5.1", description: "Momohulit kopolombusan do mogikaakawo ayat di norongou." },
      { code: "1.5.2", description: "Minsingumbal popolombus ayat miampai momoguno kopolombusan di kotunud om olinuud." },
      { code: "1.5.3", description: "Popolombus pibarasan montok mogikaakawo kohuboyoon." }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Monoinu' tuni pamansayan boros.",
    pembelajaran: [
      { code: "2.1.1", description: "Popisudong bontuk om tuni pimato." },
      { code: "2.1.2", description: "Monoinu' segmen boros montok popitongkiad putul boros." },
      { code: "2.1.3", description: "Monoinu' pisuaian do boros di kipimato." },
      { code: "2.1.4", description: "Popisudong ayat om tanda' basa'." }
    ]
  },
  "2.2": {
    code: "2.2",
    description: "Popolombus boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.2.1", description: "Popolombus tuni pimato." },
      { code: "2.2.2", description: "Mongija' montok popootus putul boros sumiliu boros kirati'." },
      { code: "2.2.3", description: "Popisuai kopolombusan do boros di kipimato." },
      { code: "2.2.4", description: "Minsingumbal popolombus tumanud loyuk di kotunud." },
      { code: "2.2.5", description: "Minsingumbal mambasa' opuhod miampai momoguno loyuk di kotunud." }
    ]
  },
  "2.3": {
    code: "2.3",
    description: "Manganu om monguama' koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.3.1", description: "Monoinu' om popoboros toilaan sondii' kokomoi nunu i okito." },
      { code: "2.3.2", description: "Mogihum komoyon boros." },
      { code: "2.3.3", description: "Momoguno koilaan id teks pambasaan." },
      { code: "2.3.4", description: "Mogihum om momorulud koilaan id teks di nabasa'." }
    ]
  },
  "2.4": {
    code: "2.4",
    description: "Poposunud kawagu koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.4.1", description: "Mogihum om papatayad woyoo' toluud mantad teks pambasaan." },
      { code: "2.4.2", description: "Momili' om papatayad boros di kohiok mantad teks pambasaan." },
      { code: "2.4.3", description: "Mongulud ayat montok popoilo kawagu koilaan mantad teks pambasaan." },
      { code: "2.4.4", description: "Momogonop peta pomusarahan montok popoilo kawagu koilaan di nabasa'." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Momonsoi boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat pimato." },
      { code: "3.1.2", description: "Monoriulud putul boros montok momonsoi boros di kirati." },
      { code: "3.1.3", description: "Monuat boros mintootoiso." },
      { code: "3.1.4", description: "Monuat numbul tumanud nuludan di kotunud." },
      { code: "3.1.5", description: "Popisuai ponuatan do boros di kipimato." }
    ]
  },
  "3.2": {
    code: "3.2",
    description: "Momonsoi ayat di kotunud om olinuud id ponuatan.",
    pembelajaran: [
      { code: "3.2.1", description: "Popisudong putul boros motok momonsoi boros mintootoiso'." },
      { code: "3.2.2", description: "Popisudong frasa montok momonsoi ayat." },
      { code: "3.2.3", description: "Monupu' ayat miampai ponguhupan do mongigia'." },
      { code: "3.2.4", description: "Momili' tanda' basa' di kotunud montok mogikaakawo ayat." }
    ]
  },
  "3.3": {
    code: "3.3",
    description: "Momonsoi mogikaakawo genre ponuatan.",
    pembelajaran: [
      { code: "3.3.1", description: "Momoguno format ponuatan di kotunud." },
      { code: "3.3.2", description: "Mongulud koilaan sumiliu iso' pangaan." },
      { code: "3.3.3", description: "Mongulud ayat sumiliu pangaan." },
      { code: "3.3.4", description: "Momogonop teks mantad grafik kumaa linear." },
      { code: "3.3.5", description: "Momonsoi genre ponuatan." }
    ]
  },
  "4.1": {
    code: "4.1",
    description: "Monginonong om momogompi kointutunan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.1.1", description: "Mongintutun koilaan kokomoi tadon tinaru Kadazan om Dusun." },
      { code: "4.1.2", description: "Monginonong susuyan kokomoi koubasanan tinaru." },
      { code: "4.1.3", description: "Momonsoi poster montok monimung koilaan kokomoi taakanon koubasanan." },
      { code: "4.1.4", description: "Kaanu momonsoi ilustrasi kokomoi basaan koubasanan tinaru." }
    ]
  },
  "4.2": {
    code: "4.2",
    description: "Popolombus do boros tinungkusan tinaru.",
    pembelajaran: [
      { code: "4.2.1", description: "Tumanud ponontudukan do mongingia' montok popolombus boros tinungkusan." },
      { code: "4.2.2", description: "Momonsoi buuk tonini' montok monimung sundait." },
      { code: "4.2.3", description: "Minsingkono' tumanud tangon di nabasa' toi ko' norongou." }
    ]
  },
  "4.3": {
    code: "4.3",
    description: "Popotilombus do Toilaan Sandad Tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.3.1", description: "Mongintutun om mogibooboros kokomoi toilaan sandad do tinaru." },
      { code: "4.3.2", description: "Poposunud toilaan sondii' kokomoi toilaan sandad do tinaru." }
    ]
  },
  "4.4": {
    code: "4.4",
    description: "Manahang om momorun tungkus koinusan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.4.1", description: "Monoriuk koilaan kokomoi koinusan tinaru." },
      { code: "4.4.2", description: "Popoilo laang momonsoi koinusan tinaru." },
      { code: "4.4.3", description: "Momonsoi tungkus koinusan maya' ponguhupan do mongingia'." }
    ]
  },
  "5.1": {
    code: "5.1",
    description: "Momuhondom koroitan om ija'an Boros Kadazandusun.",
    pembelajaran: [
      { code: "5.1.1", description: "Monompipi pimato konsonan om vokal." },
      { code: "5.1.2", description: "Mamarait tuni pimato mantad bontuk pimato di okito." },
      { code: "5.1.3", description: "Mongija' boros tumanud tuni pimato." }
    ]
  },
  "5.2": {
    code: "5.2",
    description: "Momoguno mogikaakawo Sompuruan Boros id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.2.1", description: "Papatantu kawo sompuruan boros." },
      { code: "5.2.2", description: "Manahak poomitanan do sompuruan boros." }
    ]
  },
  "5.3": {
    code: "5.3",
    description: "Momonsoi mogikaakawo boros di kotunud montok gunoon id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.3.1", description: "Monuat boros tumanud putul boros." },
      { code: "5.3.2", description: "Minsingumbal monuat boros di kipimato." }
    ]
  },
  "5.4": {
    code: "5.4",
    description: "Momonsoi mogikaakawo ayat di kotunud om olinuud id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.4.1", description: "Mongintutun nuludan ayat." },
      { code: "5.4.2", description: "Minsingumbal momonsoi ayat nuludan." },
      { code: "5.4.3", description: "Momili' tanda' basa' di kotunud montok mogikaakawo ayat." },
      { code: "5.4.4", description: "Momonsoi mogikaakawo ayat mintootoiso." }
    ]
  },
  "5.5": {
    code: "5.5",
    description: "Momoguno pomoroitan ginumu' id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.5.1", description: "Momili' pomoroitan ginumu' di kotunud." },
      { code: "5.5.2", description: "Mogibooboros montok poposogu' kopomoroitan ginumu'." }
    ]
  },
  "5.6": {
    code: "5.6",
    description: "Momoguno tukadan id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.6.1", description: "Popisudong tukadan om rati do tukadan." },
      { code: "5.6.2", description: "Momili' tukadan di kotunud montok momogonop do ayat." }
    ]
  }
};

export const DSKP_DATA_YEAR_3: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mongintutun tuni boros.",
    pembelajaran: [
      { code: "1.1.1", description: "Monoinig tuni (i) vokal toniba' (ii) vokal tanaru (mora)" },
      { code: "1.1.2", description: "Monoinu' pomoroitan boros montok mongintutun boros di nosugkuan." },
      { code: "1.1.3", description: "Monoinu' pomoroitan montok boros kikonsonan noolos." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan om loyuk di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Mamarait boros di (i) kivokal toniba' (ii) kimora" },
      { code: "1.2.2", description: "Popolombus boros nosugkuan momoguno pomoroitan di kotunud." },
      { code: "1.2.3", description: "Popolombus boros di kikonsonan noolos." }
    ]
  },
  "1.3": {
    code: "1.3",
    description: "Manahang om manahak tisuli' kumaa koilaan di norongou.",
    pembelajaran: [
      { code: "1.3.1", description: "Monginomot koilaan mantad mogikaakawo teks orongou." },
      { code: "1.3.2", description: "Mokinongou montok (i) monimbar ponguhatan (ii) popoindalan ponuhuan (iii) monuhuk pokionuon" },
      { code: "1.3.3", description: "Momogonop peta pomusarahan montok monimung koilaan." },
      { code: "1.3.4", description: "Popointalang woyoo' toluud id teks." }
    ]
  },
  "1.4": {
    code: "1.4",
    description: "Popolombus kawagu koilaan di norongou toi ko' nokito.",
    pembelajaran: [
      { code: "1.4.1", description: "Mogibooboros montok popolombus kawagu koilaan mantad bahan pongunsub." },
      { code: "1.4.2", description: "Monokod om popoboros koilan toponsol mantad teks audio." },
      { code: "1.4.3", description: "Poposunud topurimanan kokomoi teks di norongou." }
    ]
  },
  "1.5": {
    code: "1.5",
    description: "Mikomunikasi momoguno boros di kotunud, ayat di agramatis om kobooboroso' di olinuud.",
    pembelajaran: [
      { code: "1.5.1", description: "Minsingumbal popolombus mogikaakawo ayat miampai momoguno do loyuk di kotunud." },
      { code: "1.5.2", description: "Minsingumbal popolombus piumpangalan di olinuud." },
      { code: "1.5.3", description: "Popolombus: (i) pason toniba' (ii) sorita' (iii) ponuhuan" }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Monoinu' tuni pamansayan boros.",
    pembelajaran: [
      { code: "2.1.1", description: "Monompipi' vokal di noguno id isoiso' boros." },
      { code: "2.1.2", description: "Monoinu' ija'an om kopolombusan do boros di nosugkuan." },
      { code: "2.1.3", description: "Mongintutun boros di kipimato noolos." },
      { code: "2.1.4", description: "Momili' tanda' basa' di kotunud montok mogikaakawo ayat." }
    ]
  },
  "2.2": {
    code: "2.2",
    description: "Popolombus boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.2.1", description: "Mamarait isoiso' boros momoguno loyuk di kotunud." },
      { code: "2.2.2", description: "Mongija' om popoboros mogikaakawo boros." },
      { code: "2.2.3", description: "Popolombus boros di kipimato noolos." },
      { code: "2.2.4", description: "Popolombus ayat momoguno ohou di otolinahas om loyuk di kotunud." },
      { code: "2.2.5", description: "Mambasa' opuhod miampai momoguno intonasi om loyuk di kotunud." }
    ]
  },
  "2.3": {
    code: "2.3",
    description: "Manganu om monguama' koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.3.1", description: "Monoinu' om popoboros toilaan sondii' kokomoi nunu i okito." },
      { code: "2.3.2", description: "Monindu' ayat tumanud bahan pongunsub." },
      { code: "2.3.3", description: "Momoguno koilaan id teks pambasaan montok (i) monimbar ponguhatan (ii) popoindalan ponuhuan (iii) monuhuk pokionuon" },
      { code: "2.3.4", description: "Popolombus ponguhatan montok mokianu kointalangan lobi kokomoi do teks di nabasa'." }
    ]
  },
  "2.4": {
    code: "2.4",
    description: "Poposunud kawagu koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.4.1", description: "Popointalang woyoo' toluud id teks." },
      { code: "2.4.2", description: "Papatayad boros di apangkal mantad ayat toi ko' teks." },
      { code: "2.4.3", description: "Tumanud ponontudukan mongingia' montok manahang sorita' di nabasa'." },
      { code: "2.4.4", description: "Momiadang koilaan di nabasa' miampai momoguno peta pomusarahan di kosudong." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Momonsoi boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat boros di (i) kivokal toniba' (ii) kimora" },
      { code: "3.1.2", description: "Monoriulud putul boros montok momonsoi boros." },
      { code: "3.1.3", description: "Monuat boros nosugkuan." },
      { code: "3.1.4", description: "Monuat boros di kipimato noolos." },
      { code: "3.1.6", description: "Monuat boros momoguno ponuatan mirangkai." }
    ]
  },
  "3.2": {
    code: "3.2",
    description: "Momonsoi ayat di kotunud om olinuud id ponuatan.",
    pembelajaran: [
      { code: "3.2.1", description: "Momonsoi boros mintootoiso miampai momoguno ija'an di kotunud." },
      { code: "3.2.2", description: "Momogonop ayat mantad boros di pinatahak." },
      { code: "3.2.3", description: "Momonsoi mogikaakawo ayat maya' ponguhupan do mongigia'." },
      { code: "3.2.4", description: "Monuat tanda' basa' di kotunud montok mogikaakawo ayat." },
      { code: "3.2.5", description: "Monuat frasa momoguno ponuatan mirangkai." }
    ]
  },
  "3.3": {
    code: "3.3",
    description: "Momonsoi mogikaakawo genre ponuatan miampai momoguno boros om Puralan Boros di kotunud om olinuud.",
    pembelajaran: [
      { code: "3.3.1", description: "Monuat tumanud format ponuatan montok isoiso' ponuatan." },
      { code: "3.3.2", description: "Popisudong frasa toi ko' ayat montok momonsoi ponuatan di sumiliu pangaan." },
      { code: "3.3.3", description: "Momonsoi ponuatan id pangaan maya' ponguhupan mongingia'." },
      { code: "3.3.4", description: "Mongoput sorita'." }
    ]
  },
  "4.1": {
    code: "4.1",
    description: "Monginonong om momogompi kointutunan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.1.1", description: "Popisuai koubasanan id koposion tinaru Kadazan om Dusun." },
      { code: "4.1.2", description: "Monginonong sorita' tinaru di kipononsunudan." },
      { code: "4.1.3", description: "Momonsoi buuk tonini' kokomoi bontugan Kadazan om Dusun." },
      { code: "4.1.4", description: "Mongintutun tuunion tinaru." }
    ]
  },
  "4.2": {
    code: "4.2",
    description: "Popolombus do boros tinungkusan tinaru.",
    pembelajaran: [
      { code: "4.2.1", description: "Minsingumbal popolombus (i) tangon (ii) sundait (iii) hiis" },
      { code: "4.2.2", description: "Momonsoi poster sundait om sisimbar." },
      { code: "4.2.3", description: "Momonsoi kolaj montok popokito tangon di norongou toi ko' nabasa'." }
    ]
  },
  "4.3": {
    code: "4.3",
    description: "Popotilombus do toilaan sandad tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.3.1", description: "Mogihum koilaan om mogibooboros kokomoi toilaan sandad do tinaru." },
      { code: "4.3.2", description: "Poposunud koilaan kokomoi toilaan sandad do tinaru maya' buuk tagayo." }
    ]
  },
  "4.4": {
    code: "4.4",
    description: "Manahang om momorun tungkus koinusan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.4.1", description: "Monoriuk koilaan kokomoi (i) Pomoinan sandad (ii) Tuunion koubasanan" },
      { code: "4.4.2", description: "Minsingumbal (i) Mamain pomoinan sandad (ii) Popouni tuunion koubasanan" },
      { code: "4.4.3", description: "Momonsoi replika (i) Pomoinan sandad (ii) Tuunion koubasanan" }
    ]
  },
  "5.1": {
    code: "5.1",
    description: "Momuhondom koroitan om ija'an Boros Kadazandusun.",
    pembelajaran: [
      { code: "5.1.1", description: "Popotunud ija'an montok boros." },
      { code: "5.1.2", description: "Mamarait boros." },
      { code: "5.1.3", description: "Mongija' boros montok boros nosugkuan." }
    ]
  },
  "5.2": {
    code: "5.2",
    description: "Momoguno mogikaakawo Sompuruan Boros id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.2.1", description: "Monompipi' boros tumanud sompuruan." },
      { code: "5.2.2", description: "Momili' sompuruan boros di kotunud montok momogonop ayat." }
    ]
  },
  "5.3": {
    code: "5.3",
    description: "Momonsoi mogikaakawo boros di kotunud montok gunoon id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.3.1", description: "Momonsoi boros kokomoi." },
      { code: "5.3.2", description: "Minsingumbal monugku boros." }
    ]
  },
  "5.4": {
    code: "5.4",
    description: "Momonsoi mogikaakawo ayat di kotunud om olinuud id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.4.1", description: "Mongintutun ayat di kinuludan." },
      { code: "5.4.2", description: "Minsingumbal momonsoi ayat nuludan." },
      { code: "5.4.3", description: "Momoguno tanda' basa' di kotunud montok mogikaakawo ayat." },
      { code: "5.4.4", description: "Momonsoi ayat (i) mintootoiso (ii) misompuru" }
    ]
  },
  "5.5": {
    code: "5.5",
    description: "Momoguno pomoroitan ginumu' id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.5.1", description: "Mogibooboros montok papatantu' pomoroitan ginumu' di kotunud." },
      { code: "5.5.2", description: "Momogonop frasa miampai momoguno pomoroitan ginumu' di kotunud." }
    ]
  },
  "5.6": {
    code: "5.6",
    description: "Momoguno tukadan id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.6.1", description: "Momonsoi do ilustrasi montok popolombus rati' tukadan." },
      { code: "5.6.2", description: "Momoguno tukadan di kotunud id ayat." }
    ]
  }
};

export const DSKP_DATA_YEAR_6: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mongintutun tuni boros mantad teks di norongou.",
    pembelajaran: [
      { code: "1.1.1", description: "Mokinongou tuni pimato noolos id isoiso' boros." },
      { code: "1.1.2", description: "Mongintutun pomoroitan pimato montok boros noolos." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan om loyuk di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Moninduhai pomoroitan boros mantad bahan pongunsub." },
      { code: "1.2.2", description: "Mamarait mogikaakawo boros miampai momoguno kopomoroitan, otus om loyuk di kotunud." },
      { code: "1.2.3", description: "Mongintutun boros ponuduk do kakadayan id teks audio." },
      { code: "1.2.4", description: "Mongintutun boros ponuduk do pogun id teks audio." }
    ]
  },
  "1.3": {
    code: "1.3",
    description: "Mokinongou montok manahang om manahak tisuli' kumaa koilaan di norongou mantad mogikaakawo teks.",
    pembelajaran: [
      { code: "1.3.1", description: "Mokinongou montok mogihum koilaaan gama om waya' id teks audio." },
      { code: "1.3.2", description: "Mokinongou montok mongintutun idea toponsol om idea ponokodung id teks audio." },
      { code: "1.3.3", description: "Mokinongou montok monimbagos teks." },
      { code: "1.3.4", description: "Mokinongou montok mangarati' topurimanan." }
    ]
  },
  "1.4": {
    code: "1.4",
    description: "Popolombus kawagu koilaan di norongou toi ko' nokito.",
    pembelajaran: [
      { code: "1.4.1", description: "Poposogu' idea suai mantad teks toi ko’ koilaan di norongou." },
      { code: "1.4.2", description: "Papadalin koilaan di norongou id teks linear." },
      { code: "1.4.3", description: "Manahak taksiran kumaa bahan pongunsub di pinokito." },
      { code: "1.4.4", description: "Manahak sogu' kumaa bahan pongunsub di pinokito." }
    ]
  },
  "1.5": {
    code: "1.5",
    description: "Mikomunikasi momoguno boros di kotunud, ayat di agramatis om kobooboroso' di olinuud.",
    pembelajaran: [
      { code: "1.5.1", description: "Manahak pomusarahan miampai kotumbayaan sondii' tumanud uhu di pinatahak." },
      { code: "1.5.2", description: "Popolombus pibarasan montok mogikaakawo kohuboyoon." },
      { code: "1.5.3", description: "Mogibooboros kokomoi isoiso' uhu kanaanangan id kinaantakan formal." }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Monoinu' tuni pamansayan boros.",
    pembelajaran: [
      { code: "2.1.1", description: "Monginomot pamansayan montok mogikaakawo boros noolos." },
      { code: "2.1.2", description: "Monoinu' ija'an om kopolombusan do boros." }
    ]
  },
  "2.2": {
    code: "2.2",
    description: "Popolombus boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.2.1", description: "Mambasa' om monompipi' boros ponuduk do kakadayan id teks pambasaan." },
      { code: "2.2.2", description: "Mambasa' om monompipi' boros ponuduk do pogun id teks pambasaan." },
      { code: "2.2.3", description: "Monindu' komoyon boros tumanud bahan pogunsub." }
    ]
  },
  "2.3": {
    code: "2.3",
    description: "Manganu om monguama' koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.3.1", description: "Mambasa' om mamarati gama' om waya' id teks linear om okon linear." },
      { code: "2.3.2", description: "Mambasa' om mamarati' koilaan poinlisok id isoiso' teks." },
      { code: "2.3.3", description: "Mambasa' montok mogihum koilaan toponsol id teks pambasaan." },
      { code: "2.3.4", description: "Mongulud koilaan di nabasa'." },
      { code: "2.3.5", description: "Monimbagos teks pambasaan." }
    ]
  },
  "2.4": {
    code: "2.4",
    description: "Poposunud kawagu koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.4.1", description: "Poposunud gama' om waya' mantad teks." },
      { code: "2.4.2", description: "Poposunud koilaan poinlisok mantad teks toi ko' bahan pongunsub." },
      { code: "2.4.3", description: "Poposunud koilaan toponsol mantad teks toi ko' bahan pongunsub." },
      { code: "2.4.4", description: "Poposunud ponolibamban isoiso' isu id teks pambasaan." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Momonsoi boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat mogikaakawo boros noolos." },
      { code: "3.1.2", description: "Monuat boros kipimato noolos." },
      { code: "3.1.3", description: "Monuat boros tumanud bahan pongunsub di pinatahak." }
    ]
  },
  "3.2": {
    code: "3.2",
    description: "Momonsoi ayat di kotunud om olinuud id ponuatan.",
    pembelajaran: [
      { code: "3.2.1", description: "Momonsoi mogikaakawo ayat kinuludan MSAkO." },
      { code: "3.2.2", description: "Momonsoi mogikaakawo ayat montok popolombus pamagatangan." },
      { code: "3.2.3", description: "Momonsoi mogikaakawo ayat montok popolombus do lisi do wokon." },
      { code: "3.2.4", description: "Momonsoi mogikaakawo ayat montok manahak pongunsuban." }
    ]
  },
  "3.3": {
    code: "3.3",
    description: "Momonsoi mogikaakawo genre ponuatan miampai momoguno boros om Puralan Boros di kotunud om olinuud.",
    pembelajaran: [
      { code: "3.3.1", description: "Monuat teks linear om okon linear." },
      { code: "3.3.2", description: "Monuat susuyan." },
      { code: "3.3.3", description: "Monuat surat formal." },
      { code: "3.3.4", description: "Monuat panahangan." },
      { code: "3.3.5", description: "Monuat mogikaakawo ponuhuan." }
    ]
  },
  "4.1": {
    code: "4.1",
    description: "Monginonong om momogompi Kointutunan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.1.1", description: "Mokinongou om popolombus mogikaakawo sinding." },
      { code: "4.1.2", description: "Mongintutun kotumbayaan sandad do tinaru." },
      { code: "4.1.3", description: "Mongintutun koubasanan sandad tinaru." }
    ]
  },
  "4.2": {
    code: "4.2",
    description: "Popolombus do boros tinungkusan tinaru.",
    pembelajaran: [
      { code: "4.2.1", description: "Mokinongou mogikaakawo hiis." },
      { code: "4.2.2", description: "Popolombus mogikaakawo hiis." },
      { code: "4.2.3", description: "Mongintutun kawo hiis." },
      { code: "4.2.4", description: "Mokinongou om monginonong sorita' tinaru." },
      { code: "4.2.5", description: "Popolombus mogikaakawo sorita' tinaru." },
      { code: "4.2.6", description: "Popoboros ponontudukan id sorita' tinaru'." }
    ]
  },
  "4.3": {
    code: "4.3",
    description: "Popotilombus do toilaan sandad tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.3.1", description: "Papapanau ponurubungan montok mongintutun toilaan sandad tinaru kokomoi pogumoligan posorili'." },
      { code: "4.3.2", description: "Mogibooboros montok popionit koilaan di notimung mantad ponurubungan." }
    ]
  },
  "4.4": {
    code: "4.4",
    description: "Manahang om momorun tungkus koinusan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.4.1", description: "Monoriuk koilaan kokomoi padsakayan sandad." },
      { code: "4.4.2", description: "Momolabel padsakayan sandad." },
      { code: "4.4.3", description: "Momonsoi replika padsakayan sandad." }
    ]
  },
  "5.1": {
    code: "5.1",
    description: "Momuhondom koroitan om ija'an Boros Kadazandusun.",
    pembelajaran: [
      { code: "5.1.1", description: "Momoguno pimato di kotunud id ponuatan." },
      { code: "5.1.2", description: "Momoguno boros di kipimato / ' / id lisan om ponuatan." },
      { code: "5.1.3", description: "Momoguno boros di kikonsonan /b/ om /d/ id lisan om ponuatan." }
    ]
  },
  "5.2": {
    code: "5.2",
    description: "Momoguno mogikaakawo Sompuruan Boros id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.2.1", description: "Momoguno do Boros Ngaran id ayat." },
      { code: "5.2.2", description: "Momoguno do Boros Maan id ayat." },
      { code: "5.2.3", description: "Momoguno do Boros Ula id ayat." }
    ]
  },
  "5.3": {
    code: "5.3",
    description: "Momonsoi mogikaakawo boros di kotunud montok gunoon id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.3.1", description: "Mongintutun om momoguno boros ponokodung id ayat." },
      { code: "5.3.2", description: "Mongintutun om momoguno boros popoimagon id ayat." },
      { code: "5.3.3", description: "Mongintutun om momoguno boros popiromut ngaran id ayat." }
    ]
  },
  "5.4": {
    code: "5.4",
    description: "Momonsoi mogikaakawo ayat di kotunud om olinuud id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.4.1", description: "Mongintutun ayat di kinuludan AkSAK id pibarasan on ponuatan." },
      { code: "5.4.2", description: "Momonsoi ayat di kinuludan ArSM id pibarasan on ponuatan." },
      { code: "5.4.3", description: "Momonsoi ayat misompuru." },
      { code: "5.4.4", description: "Momoguno tanda' basa' id ayat." }
    ]
  },
  "5.5": {
    code: "5.5",
    description: "Momoguno pomoroitan ginumu' id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.5.1", description: "Momogonop frasa miampai momoguno pomoroitan ginumu' di kotunud." },
      { code: "5.5.2", description: "Momoguno pomoroitan ginumu' id ayat." }
    ]
  },
  "5.6": {
    code: "5.6",
    description: "Momoguno tukadan id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.6.1", description: "Momoguno tukadan di kotunud id ayat." },
      { code: "5.6.2", description: "Popoindalan pibarasan montok popointalang rati' tukadan." }
    ]
  }
};

export const DSKP_DATA_YEAR_4: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mongintutun tuni boros.",
    pembelajaran: [
      { code: "1.1.1", description: "Monoinig tuni (i) vokal toniba' (ii) vokal tanaru (mora)" },
      { code: "1.1.2", description: "Monoinu' pomoroitan boros montok mongintutun boros di nosugkuan." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan om loyuk di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Mamarait boros di (i) kivokal toniba' (ii) kimora" },
      { code: "1.2.2", description: "Popolombus boros nosugkuan momoguno pomoroitan di kotunud." }
    ]
  },
  "1.3": {
    code: "1.3",
    description: "Manahang om manahak tisuli' kumaa koilaan di norongou.",
    pembelajaran: [
      { code: "1.3.1", description: "Monginomot koilaan mantad mogikaakawo teks orongou." },
      { code: "1.3.2", description: "Mokinongou montok (i) monimbar ponguhatan (ii) popoindalan ponuhuan" }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Monoinu' tuni pamansayan boros.",
    pembelajaran: [
      { code: "2.1.1", description: "Monompipi' vokal di noguno id isoiso' boros." },
      { code: "2.1.2", description: "Monoinu' ija'an om kopolombusan do boros di nosugkuan." }
    ]
  },
  "2.2": {
    code: "2.2",
    description: "Popolombus boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.2.1", description: "Mamarait isoiso' boros momoguno loyuk di kotunud." },
      { code: "2.2.2", description: "Mongija' om popoboros mogikaakawo boros." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Momonsoi boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat boros di (i) kivokal toniba' (ii) kimora" },
      { code: "3.1.2", description: "Monoriulud putul boros montok momonsoi boros." }
    ]
  },
  "3.2": {
    code: "3.2",
    description: "Momonsoi ayat di kotunud om olinuud id ponuatan.",
    pembelajaran: [
      { code: "3.2.1", description: "Momonsoi boros mintootoiso miampai momoguno ija'an di kotunud." },
      { code: "3.2.2", description: "Momogonop ayat mantad boros di pinatahak." }
    ]
  },
  "4.1": {
    code: "4.1",
    description: "Monginonong om momogompi kointutunan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.1.1", description: "Popisuai koubasanan id koposion tinaru Kadazan om Dusun." },
      { code: "4.1.2", description: "Monginonong sorita' tinaru di kipononsunudan." }
    ]
  },
  "5.1": {
    code: "5.1",
    description: "Momuhondom koroitan om ija'an Boros Kadazandusun.",
    pembelajaran: [
      { code: "5.1.1", description: "Popotunud ija'an montok boros." },
      { code: "5.1.2", description: "Mamarait boros." }
    ]
  }
};

export const DSKP_DATA_YEAR_5: Record<string, StandardKandungan> = {
  "1.1": {
    code: "1.1",
    description: "Mongintutun tuni boros mantad teks di norongou.",
    pembelajaran: [
      { code: "1.1.1", description: "Mokinongou om mongintutun boros kituni /b/." },
      { code: "1.1.2", description: "Mokinongou om mongintutun boros kituni /d/." },
      { code: "1.1.3", description: "Mokinongou om mongintutun boros ponuhuan." },
      { code: "1.1.4", description: "Mokinongou om maganu boros ponontudukan ralan." }
    ]
  },
  "1.2": {
    code: "1.2",
    description: "Mamarait boros momoguno pomoroitan om loyuk di kotunud.",
    pembelajaran: [
      { code: "1.2.1", description: "Mamarait boros kikonsonan /b/." },
      { code: "1.2.2", description: "Mamarait boros kikonsonan /d/." },
      { code: "1.2.3", description: "Popolombus boros ponuhuan id ayat." },
      { code: "1.2.4", description: "Popolombus boros ponontudukan ralan id ayat." }
    ]
  },
  "1.3": {
    code: "1.3",
    description: "Mokinongou montok manahang om manahak tisuli' kumaa koilaan di norongou mantad mogikaakawo teks.",
    pembelajaran: [
      { code: "1.3.1", description: "Mokinongou montok monginomot koilaan di kotunud om au' kotunud." },
      { code: "1.3.2", description: "Mokinongou om monimung idea toponsol di norongou mantad mogisuai-suai teks audio." },
      { code: "1.3.3", description: "Mokinongou montok popoindalan do ponuhuan toi ko' ponontudukan." },
      { code: "1.3.4", description: "Mokinongou montok manahak pogowian." },
      { code: "1.3.5", description: "Mokinongou montok mongintutun kobolingkaangan." },
      { code: "1.3.6", description: "Mokinongou montok mongintutun woyo' toluud id teks." }
    ]
  },
  "1.4": {
    code: "1.4",
    description: "Popolombus kawagu koilaan di norongou toi ko' nokito.",
    pembelajaran: [
      { code: "1.4.1", description: "Popoboros koilaan di kotunud om au' kotunud id teks toi ko' id bahan pongunsub." },
      { code: "1.4.2", description: "Poposunud idea toponsol di notimung." },
      { code: "1.4.3", description: "Popoilo ponuhuan toi ko' ponontudukan di norongou." },
      { code: "1.4.4", description: "Minsingkono' montok popolombus pogowian do isoiso' teks di norongou." },
      { code: "1.4.5", description: "Poposogu' ponolibamban do kobolingkangan." },
      { code: "1.4.6", description: "Poposunud woyo' toluud id teks di norongou." }
    ]
  },
  "1.5": {
    code: "1.5",
    description: "Mikomunikasi momoguno boros di kotunud, ayat di agramatis om kobooboroso' di olinuud.",
    pembelajaran: [
      { code: "1.5.1", description: "Mampayat id pibarasan montok tuduan manahak sogu'." },
      { code: "1.5.2", description: "Manahak tisuli' kokomoi bahan pongunsub." },
      { code: "1.5.3", description: "Popolombus mogikaakawo ayat miampai momoguno otus om loyuk di kotunud." },
      { code: "1.5.4", description: "Mongusui watak montok popolombus pomusarahan." }
    ]
  },
  "2.1": {
    code: "2.1",
    description: "Monoinu' tuni pamansayan boros.",
    pembelajaran: [
      { code: "2.1.1", description: "Monoinu' ija'an om kopolombusan do boros." },
      { code: "2.1.2", description: "Monginomot pamansayan montok mogikaakawo boros." }
    ]
  },
  "2.2": {
    code: "2.2",
    description: "Popolombus boros momoguno pomoroitan di kotunud.",
    pembelajaran: [
      { code: "2.2.1", description: "Mambasa' montok maganu koilaan id teks fiksyen om okon fiksyen." },
      { code: "2.2.2", description: "Mambasa' montok maganu koilaan mantad teks linear om okon linear." }
    ]
  },
  "2.3": {
    code: "2.3",
    description: "Manganu om monguama' koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.3.1", description: "Mangarati' om monompipi' koilaan di nabasa'." },
      { code: "2.3.2", description: "Mongompuri koilaan di nabasa'." },
      { code: "2.3.3", description: "Mongulud koilaan tumanud nuludan sorita' id teks." },
      { code: "2.3.4", description: "Momiadang kowoowoyoo watak id susuyan." }
    ]
  },
  "2.4": {
    code: "2.4",
    description: "Poposunud kawagu koilaan di nabasa'.",
    pembelajaran: [
      { code: "2.4.1", description: "Monindu' komoyon boros tumanud bahan pogunsub." },
      { code: "2.4.2", description: "Poposunud woyo' toluud mantad teks toi ko' bahan pongunsub." },
      { code: "2.4.3", description: "Popointalang koilaan di nabasa' mantad mogisuai-suai tadon." }
    ]
  },
  "3.1": {
    code: "3.1",
    description: "Momonsoi boros.",
    pembelajaran: [
      { code: "3.1.1", description: "Monuat boros ponuhuan." },
      { code: "3.1.2", description: "Monuat boros ponontuduk ralan." },
      { code: "3.1.3", description: "Monuat boros poposogu' pomusarahan." },
      { code: "3.1.4", description: "Monuat boros di kipimato: i) /b/ ii) /d/" }
    ]
  },
  "3.2": {
    code: "3.2",
    description: "Momonsoi ayat di kotunud om olinuud id ponuatan.",
    pembelajaran: [
      { code: "3.2.1", description: "Monuat mogikaakawo ayat kinuludan MSO." },
      { code: "3.2.2", description: "Monuat mogikaakawo ayat montok ponontudukan ralan." },
      { code: "3.2.3", description: "Monuat mogikaakawo ayat montok manahak ponuhuan." },
      { code: "3.2.4", description: "Monuat mogikaakawo ayat montok manahak sogu'." }
    ]
  },
  "3.3": {
    code: "3.3",
    description: "Momonsoi mogikaakawo genre ponuatan miampai momoguno boros om Puralan Boros di kotunud om olinuud.",
    pembelajaran: [
      { code: "3.3.1", description: "Momonsoi pangaan montok mogikaakawo ponuatan teks linear om teks okon linear." },
      { code: "3.3.2", description: "Monuat susuyan." },
      { code: "3.3.3", description: "Monuat surat au' formal." },
      { code: "3.3.4", description: "Monuat pibarasan montok manahak sogu'." }
    ]
  },
  "4.1": {
    code: "4.1",
    description: "Monginonong om momogompi kointutunan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.1.1", description: "Monoriuk koilaan kokomoi tinunturu' sandad." },
      { code: "4.1.2", description: "Popokito koilaan kokomoi tinunturu' sandad." }
    ]
  },
  "4.2": {
    code: "4.2",
    description: "Popolombus do boros tinungkusan tinaru.",
    pembelajaran: [
      { code: "4.2.1", description: "Mokinongou om popolombus mogikaakawo hiis." },
      { code: "4.2.2", description: "Popolombus hiis miampai ohou, loyuk, pomoroitan om otus di kotunud." },
      { code: "4.2.3", description: "Mogibooboros montok monginonog mogikaakawo hiis." }
    ]
  },
  "4.3": {
    code: "4.3",
    description: "Popotilombus do toilaan sandad tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.3.1", description: "Monoriuk koilaan kokomoi bakaang dompuran sandad." },
      { code: "4.3.2", description: "Mogibooboros montok popionit koilaan di notimung mantad ponurubungan." }
    ]
  },
  "4.4": {
    code: "4.4",
    description: "Manahang om momorun tungkus koinusan tinaru Kadazan om Dusun.",
    pembelajaran: [
      { code: "4.4.1", description: "Momonsoi poster kokomoi i) Tinunturu' sandad ii) Bakaang dompuran sandad" },
      { code: "4.4.2", description: "Popointutun toilan sandad tinaru." },
      { code: "4.4.3", description: "Momonsoi replika i) Tinunturu' sandad ii) Bakaang dompuran sandad" }
    ]
  },
  "5.1": {
    code: "5.1",
    description: "Momuhondom koroitan om ija'an Boros Kadazandusun.",
    pembelajaran: [
      { code: "5.1.1", description: "Momoguno pimato di kotunud id ponuatan." },
      { code: "5.1.2", description: "Momoguno boros di kikonsonan /b/ om /d/ id lisan om ponuatan." },
      { code: "5.1.3", description: "Mongintutun pomogunaan boros momohulit." },
      { code: "5.1.4", description: "Mongintutun pomogunaan boros popionit." },
      { code: "5.1.5", description: "Mongintutun pomogunaan boros ponuduk kinoyonon." }
    ]
  },
  "5.2": {
    code: "5.2",
    description: "Momoguno mogikaakawo Sompuruan Boros id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.2.1", description: "Momonsoi panandatan miampai momoguno boros ponowoli ngaran." },
      { code: "5.2.2", description: "Momonsoi panandatan miampai momoguno boros maan." },
      { code: "5.2.3", description: "Momonsoi panandatan miampai momoguno boros ula." },
      { code: "5.2.4", description: "Momonsoi panandatan miampai momoguno boros popionit." }
    ]
  },
  "5.3": {
    code: "5.3",
    description: "Momonsoi mogikaakawo boros di kotunud montok gunoon id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.3.1", description: "Momoguno patikol i id panandatan." },
      { code: "5.3.2", description: "Momoguno patikol di id panandatan." },
      { code: "5.3.3", description: "Momoguno patikol o id panandatan." },
      { code: "5.3.4", description: "Momoguno patikol do id panandatan." }
    ]
  },
  "5.4": {
    code: "5.4",
    description: "Momonsoi mogikaakawo ayat di kotunud om olinuud id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.4.1", description: "Momoguno nuludan panandatan MSMO id pibarasan on ponuatan." },
      { code: "5.4.2", description: "Momoguno nuludan panandatan MSOO id pibarasan om ponuatan." },
      { code: "5.4.3", description: "Momoguno nuludan panandatan MSOM id pibarasan om ponuatan." },
      { code: "5.4.4", description: "Momonsoi panandatan miampai momoguno boros momohulit." },
      { code: "5.4.5", description: "Momonsoi panandatan miampai momoguno boros pongudio." }
    ]
  },
  "5.5": {
    code: "5.5",
    description: "Momoguno pomoroitan ginumu' id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.5.1", description: "Momogonop frasa miampai momoguno pomoroitan ginumu' di kotunud." },
      { code: "5.5.2", description: "Momoguno pomoroitan ginumu' id ayat." }
    ]
  },
  "5.6": {
    code: "5.6",
    description: "Momoguno tukadan id pibarasan om ponuatan.",
    pembelajaran: [
      { code: "5.6.1", description: "Momoguno tukadan di kotunud id ayat." },
      { code: "5.6.2", description: "Popoindalan pibarasan montok popointalang rati' tukadan." }
    ]
  }
};

export const DSKP_DATA: Record<number, Record<string, StandardKandungan>> = {
  1: DSKP_DATA_YEAR_1,
  2: DSKP_DATA_YEAR_2,
  3: DSKP_DATA_YEAR_3,
  4: DSKP_DATA_YEAR_4,
  5: DSKP_DATA_YEAR_5,
  6: DSKP_DATA_YEAR_6
};

export const RPT_DATA_YEAR_1: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Keluarga",
    sk: ["1.1", "1.2"],
    sp: ["1.1.1", "1.1.2", "1.2.1"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Keluarga",
    sk: ["2.1", "3.1"],
    sp: ["2.1.1", "3.1.1"]
  }
];

export const RPT_DATA_YEAR_2: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Sikul Koupusan",
    sk: ["1.1", "1.2", "2.1", "1.3"],
    sp: ["1.1.1", "1.2.1", "2.1.1", "1.3.1"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Sikul Koupusan",
    sk: ["2.3", "1.5", "5.1", "2.2"],
    sp: ["2.3.4", "1.5.1", "5.1.1", "2.2.1"]
  },
  {
    week: 4,
    theme: "Winoun Sondii",
    unit: "Sikul Koupusan",
    sk: ["2.1", "2.2", "3.1", "4.2", "2.3"],
    sp: ["2.1.2", "2.2.2", "3.1.2", "4.2.1", "2.3.2"]
  },
  {
    week: 5,
    theme: "Winoun Sondii",
    unit: "Sikul ku Lamin ku",
    sk: ["1.1", "1.2", "1.3", "1.5"],
    sp: ["1.1.2", "1.2.3", "1.3.1", "1.5.3"]
  },
  {
    week: 6,
    theme: "Winoun Sondii",
    unit: "Sikul ku Lamin ku",
    sk: ["2.1", "2.2", "2.3", "2.4", "5.2"],
    sp: ["2.1.3", "2.2.2", "2.2.3", "2.3.1", "2.4.4", "5.2.1"]
  }
];

export const RPT_DATA_YEAR_3: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Sikul Koginawaan Ku",
    sk: ["1.2", "1.3", "1.5", "2.2"],
    sp: ["1.2.1", "1.3.1", "1.5.2", "2.2.5"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Sikul Koginawaan Ku",
    sk: ["2.1", "3.1", "4.2", "5.2", "5.3"],
    sp: ["2.2.3", "2.1.3", "3.1.1", "3.1.2", "4.2.1", "5.2.2", "5.3.1"]
  },
  {
    week: 4,
    theme: "Winoun Sondii",
    unit: "Sipoot",
    sk: ["1.1", "1.2", "1.3"],
    sp: ["1.1.2", "1.2.2", "1.3.1", "1.3.3"]
  },
  {
    week: 5,
    theme: "Winoun Sondii",
    unit: "Sipoot",
    sk: ["1.5", "2.1", "2.2"],
    sp: ["1.5.2", "2.1.4", "2.2.2", "2.2.3", "2.2.5"]
  },
  {
    week: 6,
    theme: "Winoun Sondii",
    unit: "Sipoot",
    sk: ["3.1", "3.3"],
    sp: ["3.1.2", "3.1.3", "3.3.1"]
  },
  {
    week: 7,
    theme: "Winoun Sondii",
    unit: "Sipoot",
    sk: ["4.1", "5.1", "5.3", "5.4"],
    sp: ["4.1.3", "5.1.3", "5.3.1", "5.3.2", "5.4.2"]
  }
];

export const RPT_DATA_YEAR_6: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Tambalut",
    sk: ["1.1", "1.4", "2.3", "2.4"],
    sp: ["1.1.1", "1.1.2", "1.4.1", "2.3.4", "2.4.4"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Tambalut",
    sk: ["5.4", "5.3", "3.3"],
    sp: ["5.4.4", "5.3.1", "3.3.3"]
  },
  {
    week: 4,
    theme: "Winoun Sondii",
    unit: "Tambalut",
    sk: ["4.2", "4.1"],
    sp: ["4.2.4", "4.1.1"]
  },
  {
    week: 5,
    theme: "Winoun Sondii",
    unit: "Pomoinan",
    sk: ["4.3", "2.1", "5.2"],
    sp: ["4.3.2", "2.1.2", "5.2.2"]
  },
  {
    week: 6,
    theme: "Winoun Sondii",
    unit: "Pomoinan",
    sk: ["3.1", "4.3", "4.2"],
    sp: ["3.1.3", "4.3.2", "4.2.2"]
  }
];

export const RPT_DATA_YEAR_4: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Tinaru ku",
    sk: ["1.1", "1.2"],
    sp: ["1.1.1", "1.2.1"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Tinaru ku",
    sk: ["2.1", "3.1"],
    sp: ["2.1.1", "3.1.1"]
  },
  {
    week: 4,
    theme: "Winoun Sondii",
    unit: "Koubasanan",
    sk: ["1.3", "2.2"],
    sp: ["1.3.1", "2.2.1"]
  }
];

export const RPT_DATA_YEAR_5: RPTWeek[] = [
  {
    week: 2,
    theme: "Winoun Sondii",
    unit: "Kaanangan ku",
    sk: ["1.1", "1.4"],
    sp: ["1.1.2", "1.4.5"]
  },
  {
    week: 3,
    theme: "Winoun Sondii",
    unit: "Kaanangan ku",
    sk: ["2.3", "2.1"],
    sp: ["2.3.1", "2.1.2"]
  },
  {
    week: 4,
    theme: "Winoun Sondii",
    unit: "Kaanangan ku",
    sk: ["5.2", "5.4", "3.3", "3.2", "4.1"],
    sp: ["5.2.3", "5.4.4", "3.3.3", "3.2.1", "4.1.2"]
  },
  {
    week: 5,
    theme: "Winoun Sondii",
    unit: "Sombol ku",
    sk: ["1.5", "1.2"],
    sp: ["1.5.2", "1.2.1"]
  },
  {
    week: 6,
    theme: "Winoun Sondii",
    unit: "Sombol ku",
    sk: ["2.1", "2.4", "5.1"],
    sp: ["2.1.1", "2.4.2", "5.1.1", "5.1.2"]
  },
  {
    week: 7,
    theme: "Winoun Sondii",
    unit: "Sombol ku",
    sk: ["3.1", "3.3", "4.3"],
    sp: ["3.1.4", "3.3.2", "4.3.2"]
  },
  {
    week: 8,
    theme: "Winoun Sondii",
    unit: "Pogun Kaandasan Ku",
    sk: ["1.5", "1.3"],
    sp: ["1.5.1", "1.5.4", "1.3.1"]
  },
  {
    week: 10,
    theme: "Winoun Sondii",
    unit: "Pogun Kaandasan Ku",
    sk: ["1.4", "2.2"],
    sp: ["1.4.1", "2.2.1"]
  },
  {
    week: 11,
    theme: "Winoun Sondii",
    unit: "Pogun Kaandasan Ku",
    sk: ["2.3", "2.4"],
    sp: ["2.3.2", "2.4.1"]
  },
  {
    week: 12,
    theme: "Winoun Sondii",
    unit: "Pogun Kaandasan Ku",
    sk: ["5.4", "5.2"],
    sp: ["5.4.5", "5.2.1"]
  },
  {
    week: 13,
    theme: "Winoun Sondii",
    unit: "Pogun Kaandasan Ku",
    sk: ["3.2", "4.3"],
    sp: ["3.2.2", "4.3.2"]
  },
  {
    week: 14,
    theme: "Winoun Toilaan",
    unit: "Kinoyonon Posorili",
    sk: ["1.5", "1.2"],
    sp: ["1.5.2", "1.1.4", "1.2.4"]
  },
  {
    week: 16,
    theme: "Winoun Toilaan",
    unit: "Kinoyonon Posorili",
    sk: ["2.2", "2.3"],
    sp: ["2.2.2", "2.3.3"]
  },
  {
    week: 17,
    theme: "Winoun Toilaan",
    unit: "Kinoyonon Posorili",
    sk: ["5.2", "5.4", "3.1", "4.1"],
    sp: ["5.2.2", "5.4.3", "3.1.2", "4.1.1"]
  },
  {
    week: 18,
    theme: "Winoun Toilaan",
    unit: "Karamayan id Pogun Sabah",
    sk: ["1.2", "1.3"],
    sp: ["1.2.2", "1.3.2"]
  },
  {
    week: 19,
    theme: "Winoun Toilaan",
    unit: "Karamayan id Pogun Sabah",
    sk: ["2.4", "2.3", "5.1", "5.2", "3.1"],
    sp: ["2.4.2", "2.3.4", "5.1.5", "5.2.3", "3.1.4"]
  },
  {
    week: 20,
    theme: "Winoun Toilaan",
    unit: "Karamayan id Pogun Sabah",
    sk: ["3.2", "4.1"],
    sp: ["3.2.4", "4.1.2"]
  },
  {
    week: 21,
    theme: "Winoun Toilaan",
    unit: "Basaan om Kakamot Pomogingo",
    sk: ["1.1", "1.2", "1.4", "1.3"],
    sp: ["1.1.3", "1.2.3", "1.4.3", "1.3.3"]
  },
  {
    week: 22,
    theme: "Winoun Toilaan",
    unit: "Basaan om Kakamot Pomogingo",
    sk: ["2.2", "2.3", "5.3", "5.1"],
    sp: ["2.2.2", "2.3.2", "5.3.3", "5.1.3"]
  },
  {
    week: 23,
    theme: "Winoun Toilaan",
    unit: "Basaan om Kakamot Pomogingo",
    sk: ["3.1", "3.2", "4.4"],
    sp: ["3.1.1", "3.2.3", "4.4.3", "4.4.1"]
  },
  {
    week: 24,
    theme: "Winoun Toilaan",
    unit: "Omitai Tangawasi",
    sk: ["1.5", "2.2"],
    sp: ["1.5.2", "1.3.5"]
  },
  {
    week: 25,
    theme: "Winoun Toilaan",
    unit: "Omitai Tangawasi",
    sk: ["2.4", "2.2"],
    sp: ["2.4.2", "2.2.2"]
  },
  {
    week: 26,
    theme: "Winoun Toilaan",
    unit: "Omitai Tangawasi",
    sk: ["5.3", "5.5", "3.3", "4.2"],
    sp: ["5.3.1", "5.3.4", "5.5.1", "5.5.2", "3.3.2", "4.2.2"]
  },
  {
    week: 27,
    theme: "Winoun Toilaan",
    unit: "Kakamot Suang Lamin",
    sk: ["1.3", "2.1", "2.3"],
    sp: ["1.3.3", "2.1.2", "2.3.1"]
  },
  {
    week: 28,
    theme: "Winoun Toilaan",
    unit: "Kakamot Suang Lamin",
    sk: ["5.3", "5.1", "3.1", "3.2", "4.4"],
    sp: ["5.3.2", "5.1.2", "3.1.3", "3.2.1", "4.4.1", "4.4.3"]
  },
  {
    week: 29,
    theme: "Winoun Toilaan",
    unit: "Pongindopuan",
    sk: ["1.5"],
    sp: ["1.5.2", "1.3.5"]
  },
  {
    week: 30,
    theme: "Winoun Toilaan",
    unit: "Pongindopuan",
    sk: ["1.3", "1.5"],
    sp: ["1.5.3"]
  },
  {
    week: 32,
    theme: "Winoun Toilaan",
    unit: "Pongindopuan",
    sk: ["2.3", "2.2", "2.3", "2.4", "5.4", "3.3", "4.3"],
    sp: ["2.3.2", "2.2.2", "2.3.3", "2.4.1", "5.4.2", "3.3.4", "4.3.1"]
  },
  {
    week: 33,
    theme: "Winoun Susuyan",
    unit: "Susumuni",
    sk: ["1.5", "1.4", "2.1"],
    sp: ["1.5.2", "1.4.2", "2.1.1"]
  },
  {
    week: 34,
    theme: "Winoun Susuyan",
    unit: "Susumuni",
    sk: ["2.4", "5.1", "3.1", "4.4", "4.1"],
    sp: ["2.4.2", "5.1.4", "3.1.4", "4.4.2", "4.1.2"]
  },
  {
    week: 35,
    theme: "Winoun Susuyan",
    unit: "Momogompi om Mononduli",
    sk: ["1.4", "1.5", "2.4", "2.3"],
    sp: ["1.4.6", "1.5.3", "2.4.3", "2.3.1"]
  },
  {
    week: 36,
    theme: "Winoun Susuyan",
    unit: "Momogompi om Mononduli",
    sk: ["5.4", "3.1", "3.2", "4.2"],
    sp: ["5.4.1", "3.1.4", "3.2.1", "4.2.1"]
  },
  {
    week: 37,
    theme: "Winoun Susuyan",
    unit: "Sandad Pogun",
    sk: ["1.3", "1.4", "1.5", "1.3"],
    sp: ["1.3.4", "1.4.4", "1.5.2", "1.3.2"]
  },
  {
    week: 38,
    theme: "Winoun Susuyan",
    unit: "Sandad Pogun",
    sk: ["1.3", "1.4", "2.3", "2.2", "5.6"],
    sp: ["1.3.5", "1.4.5", "2.3.2", "2.2.1", "5.6.2", "5.6.1"]
  },
  {
    week: 39,
    theme: "Winoun Susuyan",
    unit: "Sandad Pogun",
    sk: ["5.2", "3.3", "4.2"],
    sp: ["5.2.4", "3.3.1", "4.2.1", "4.2.2"]
  }
];

export const RPT_DATA: Record<number, RPTWeek[]> = {
  1: RPT_DATA_YEAR_1,
  2: RPT_DATA_YEAR_2,
  3: RPT_DATA_YEAR_3,
  4: RPT_DATA_YEAR_4,
  5: RPT_DATA_YEAR_5,
  6: RPT_DATA_YEAR_6
};

export const THEMES_YEAR_1 = [
  {
    name: "Winoun Sondii",
    units: ["Keluarga", "Sikula", "Posorili"]
  }
];

export const THEMES_YEAR_2 = [
  {
    name: "Winoun Sondii",
    units: ["Sikul Koupusan", "Sikul ku Lamin ku", "Piobpinayan", "Boogian Tinan"]
  },
  {
    name: "Winoun Toilaan",
    units: ["Timpu Kohiok", "Bontuk", "Suang Lamin", "Lamin ku"]
  },
  {
    name: "Winoun Susuyan",
    units: ["Tadau Sominggu", "Koua'an", "Kinotuan Ku", "Kinotuan Talun"]
  }
];

export const THEMES_YEAR_3 = [
  {
    name: "Winoun Sondii",
    units: ["Sikul Koginawaan Ku", "Sipoot", "Timpu Ounsikou"]
  },
  {
    name: "Winoun Toilaan",
    units: ["Pomoinan", "Tuunion", "Padsakayan", "Tanom Posorili"]
  },
  {
    name: "Winoun Susuyan",
    units: ["Pakalajaan", "Tayam", "Songongi'"]
  }
];

export const THEMES_YEAR_6 = [
  {
    name: "Winoun Sondii",
    units: ["Tambalut", "Pomoinan", "Gatango Timpu", "Kakadayan"]
  },
  {
    name: "Winoun Toilaan",
    units: ["Pomutanaman", "Padsakayan", "Teknologi", "Podtuongisan"]
  },
  {
    name: "Winoun Susuyan",
    units: ["Koubasanan", "Upuso posorili", "Karamayan", "Sunduan Mamasok"]
  }
];

export const THEMES_YEAR_4 = [
  {
    name: "Winoun Sondii",
    units: ["Tinaru ku", "Koubasanan", "Taakanon"]
  },
  {
    name: "Winoun Toilaan",
    units: ["Basaan", "Koinusan", "Toilaan Sandad"]
  },
  {
    name: "Winoun Susuyan",
    units: ["Pomoinan", "Tuunion", "Padsakayan", "Tanom"]
  }
];

export const THEMES_YEAR_5 = [
  {
    name: "Winoun Sondii",
    units: ["Kaanangan Ku", "Sombol Ku", "Pogun Kaandasan Ku"]
  },
  {
    name: "Winoun Toilaan",
    units: ["Kinoyonon Posorili", "Karamayan id Pogun Sabah", "Basaan om Kakamot Pomogingo", "Omitai Tangawasi", "Kakamot Suang Lamin", "Pongindopuan"]
  },
  {
    name: "Winoun Susuyan",
    units: ["Susumuni", "Momogompi om Mononduli", "Sandad Pogun"]
  }
];

export const THEMES: Record<number, typeof THEMES_YEAR_6> = {
  1: THEMES_YEAR_1,
  2: THEMES_YEAR_2,
  3: THEMES_YEAR_3,
  4: THEMES_YEAR_4,
  5: THEMES_YEAR_5,
  6: THEMES_YEAR_6
};
