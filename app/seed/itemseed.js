"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedVendor = void 0;
var connectMongo_1 = require("../lib/connectMongo");
var items_1 = require("../models/items");
var itemSeed = [
    // --- Vendor XI-RPL (vd-0001) - id: 6a788e2603e5131f3f444be2 ---
    {
        vendorId: "6a788e2603e5131f3f444be2",
        name: "Siomay Bandung",
        photo: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=600&auto=format&fit=crop&q=60",
        price: 10000,
        description: "Siomay ikan tenggiri lengkap dengan bumbu kacang, kentang, kol, dan telur.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be2",
        name: "Es Teh Manis",
        photo: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60",
        price: 3000,
        description: "Es teh manis segar pelepas dahaga saat istirahat sekolah.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be2",
        name: "Kerupuk Udang",
        photo: "https://images.unsplash.com/photo-1599487484170-7c9e6e4ce3f7?w=600&auto=format&fit=crop&q=60",
        price: 2000,
        description: "Kerupuk udang renyah pendamping makan siang.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be2",
        name: "Aqua Botol",
        photo: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Air mineral dingin kemasan botol 600ml.",
        type: "Minuman",
    },
    // --- Vendor XI-SIJA (vd-0002) - id: 6a788e2603e5131f3f444be3 ---
    {
        vendorId: "6a788e2603e5131f3f444be3",
        name: "Batagor",
        photo: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=60",
        price: 12000,
        description: "Bakso tahu goreng renyah disiram saus kacang gurih pedas.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be3",
        name: "Es Jeruk",
        photo: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Perasan jeruk asli segar kaya vitamin C.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be3",
        name: "Piscok Lumer",
        photo: "https://images.unsplash.com/photo-1603532648955-03931025ed75?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Pisang cokelat lumer dibalut kulit lumpia renyah.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be3",
        name: "Sosis Bakar",
        photo: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=60",
        price: 7000,
        description: "Sosis jumbo dibakar dengan olesan saus pedas manis.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be3",
        name: "Teh Kotak",
        photo: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Teh melati kemasan kotak siap minum.",
        type: "Minuman",
    },
    // --- Vendor XI-TKJ (vd-0003) - id: 6a788e2603e5131f3f444be4 ---
    {
        vendorId: "6a788e2603e5131f3f444be4",
        name: "Cireng Crispy",
        photo: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Aci digoreng garing di luar kenyal di dalam, lengkap dengan bumbu rujak.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be4",
        name: "Telur Gulung",
        photo: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Jajanan legendaris anak sekolah digoreng tusuk dengan saus sambal.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be4",
        name: "Es Susu Kopi",
        photo: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60",
        price: 8000,
        description: "Kopi susu kekinian penambah semangat belajar siang hari.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be4",
        name: "Makaroni Ngehe",
        photo: "https://images.unsplash.com/photo-1621996346565-e3d5d6281298?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Makaroni goreng gurih dengan pilihan bumbu super pedas.",
        type: "Snack",
    },
    // --- Vendor XI-DPIB (vd-0004) - id: 6a788e2603e5131f3f444be5 ---
    {
        vendorId: "6a788e2603e5131f3f444be5",
        name: "Mie Ayam Cup",
        photo: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60",
        price: 8000,
        description: "Mie ayam gurih praktis dalam cup ukuran pas untuk jam istirahat.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be5",
        name: "Es Cokelat",
        photo: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60",
        price: 7000,
        description: "Es minuman cokelat dingin manis menyegarkan.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be5",
        name: "Tahu Walik",
        photo: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60",
        price: 6000,
        description: "Tahu goreng dibalik isi adonan ayam gurih dicocol sambal kecap.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be5",
        name: "Keripik Singkong Balado",
        photo: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Keripik singkong renyah berbalut bumbu balado pedas manis.",
        type: "Snack",
    },
    // --- Vendor XI-TKP (vd-0005) - id: 6a788e2603e5131f3f444be6 ---
    {
        vendorId: "6a788e2603e5131f3f444be6",
        name: "Roti Bakar Coklat Keju",
        photo: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=60",
        price: 10000,
        description: "Roti tawar panggang dengan lelehan mentega, meses cokelat, dan keju parut melimpah.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be6",
        name: "Es Timun Suri",
        photo: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Minuman segar serutan timun suri dengan sirup manis.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be6",
        name: "Martabak Mini",
        photo: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Martabak manis mini aneka topping cokelat dan kacang.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be6",
        name: "Sumpah Udang / Lumpia",
        photo: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Lumpia goreng isi sayur dan bihun renyah.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be6",
        name: "Pocari Sweat",
        photo: "https://images.unsplash.com/photo-1622484214028-5696c78bf35a?w=600&auto=format&fit=crop&q=60",
        price: 7000,
        description: "Minuman ion pengganti cairan tubuh setelah olahraga.",
        type: "Minuman",
    },
    // --- Vendor XI-TKR (vd-0006) - id: 6a788e2603e5131f3f444be7 ---
    {
        vendorId: "6a788e2603e5131f3f444be7",
        name: "Nasi Uduk Bungkus",
        photo: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=60",
        price: 7000,
        description: "Nasi uduk gurih lengkap dengan bihun, kentang balado, dan kerupuk.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be7",
        name: "Es Teh Tawar",
        photo: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60",
        price: 2000,
        description: "Teh tawar dingin pelepas haus.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be7",
        name: "Gorengan Tempe Mendoan",
        photo: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60",
        price: 2000,
        description: "Tempe mendoan hangat disajikan dengan cabai rawit hijau.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be7",
        name: "Kerupuk Kaleng",
        photo: "https://images.unsplash.com/photo-1599487484170-7c9e6e4ce3f7?w=600&auto=format&fit=crop&q=60",
        price: 1000,
        description: "Kerupuk putih kaleng legendaris kantin sekolah.",
        type: "Snack",
    },
    // --- Vendor XI-TP (vd-0007) - id: 6a788e2603e5131f3f444be8 ---
    {
        vendorId: "6a788e2603e5131f3f444be8",
        name: "Bakso Beranak Mini",
        photo: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60",
        price: 12000,
        description: "Mangkok bakso hangat lengkap dengan kuah kaldu sapi asli.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be8",
        name: "Es Kuwut",
        photo: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60",
        price: 6000,
        description: "Es kelapa muda serut dengan perasan jeruk nipis dan selasih.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be8",
        name: "Keripik Pangsit Pedas",
        photo: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Kulit pangsit digoreng tipis renyah dengan taburan bubuk cabai.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be8",
        name: "Puding Cup Cokelat",
        photo: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Puding cokelat lembut dengan fla vanila manis.",
        type: "Snack",
    },
    // --- Vendor XI-DGM (vd-0008) - id: 6a788e2603e5131f3f444be9 ---
    {
        vendorId: "6a788e2603e5131f3f444be9",
        name: "Seblak Ceker",
        photo: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&auto=format&fit=crop&q=60",
        price: 10000,
        description: "Kerupuk basah kuah kencur pedas gurih dengan topping ceker empuk.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444be9",
        name: "Es Lemon Tea",
        photo: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60",
        price: 5000,
        description: "Teh dingin segar berpadu dengan perasan lemon asli.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444be9",
        name: "Kentang Goreng",
        photo: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=60",
        price: 8000,
        description: "French fries gurih renyah dengan taburan bumbu balado.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444be9",
        name: "Sosis Solo",
        photo: "https://images.unsplash.com/photo-1603532648955-03931025ed75?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Dadar gulung tipis isi suwiran daging ayam gurih.",
        type: "Snack",
    },
    // --- Vendor XI-TITL (vd-0009) - id: 6a788e2603e5131f3f444bea ---
    {
        vendorId: "6a788e2603e5131f3f444bea",
        name: "Burger Kantin",
        photo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=60",
        price: 12000,
        description: "Burger mini isi patty ayam, selada, dan saus spesial kantin.",
        type: "Makanan",
    },
    {
        vendorId: "6a788e2603e5131f3f444bea",
        name: "Es Milo Dinosaur",
        photo: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60",
        price: 9000,
        description: "Minuman susu cokelat Milo dingin dengan taburan bubuk milo melimpah di atasnya.",
        type: "Minuman",
    },
    {
        vendorId: "6a788e2603e5131f3f444bea",
        name: "Nugget Goreng",
        photo: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=60",
        price: 6000,
        description: "Nugget ayam goreng isi 5 potong dengan saus sambal.",
        type: "Snack",
    },
    {
        vendorId: "6a788e2603e5131f3f444bea",
        name: "Donut Gula",
        photo: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60",
        price: 4000,
        description: "Donat empuk bertabur gula halus manis.",
        type: "Snack",
    },
];
var seedVendor = function () { return __awaiter(void 0, void 0, void 0, function () {
    var e_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                console.log("Connecting to database...");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, connectMongo_1.default)()];
            case 2:
                _a.sent();
                // Clear existing data
                return [4 /*yield*/, items_1.default.deleteMany({})];
            case 3:
                // Clear existing data
                _a.sent();
                // Insert new seed data
                return [4 /*yield*/, items_1.default.insertMany(itemSeed)];
            case 4:
                // Insert new seed data
                _a.sent();
                console.log({
                    status: true,
                    data: "Successfully inserted seed data to collection",
                });
                return [3 /*break*/, 6];
            case 5:
                e_1 = _a.sent();
                console.error({
                    status: false,
                    data: e_1 instanceof Error ? e_1.message : "Unknown error",
                });
                process.exitCode = 1;
                return [3 /*break*/, 6];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.seedVendor = seedVendor;
(0, exports.seedVendor)().then(function () {
    process.exit(process.exitCode || 0);
});
