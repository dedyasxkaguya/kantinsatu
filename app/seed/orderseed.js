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
exports.seedOrders = void 0;
var connectMongo_1 = require("../lib/connectMongo");
var items_1 = require("../models/items");
var orders_1 = require("../models/orders");
var user_1 = require("../models/user");
var sampleNotes = [
    "Pedas sedang, bumbu kacangnya dibanyakin ya kak.",
    "Manisnya sedikit aja (less sugar), es batu dikurangi.",
    "Tolong digoreng garing, gress dari penggorengan.",
    "Saus mayonnaise disatuin sama saus pedas.",
    "Pakai sedotan dan cup double biar gak cepat meleleh.",
    "Sambal kecapnya minta double ya.",
    "Minta cabai rawit hijau yang banyak.",
    "Plastik diikat kencang biar gak tumpah.",
    "Kuahnya dipisah biar gak mengembang.",
    "Jangan pakai sayur, tambah saus sambal."
];
// interface RandomElement{
//   _id:string
// }
var statuses = ["pending", "approved", "rejected"];
var getRandomElement = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
var getRandomElementCollection = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
var seedOrders = function () { return __awaiter(void 0, void 0, void 0, function () {
    var users, items, usersArray_1, itemsArray_1, orderSeed, i, randomUser, randomItem, e_1, e_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                console.log("connecting to database...");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 10, , 11]);
                return [4 /*yield*/, (0, connectMongo_1.default)()];
            case 2:
                _a.sent();
                return [4 /*yield*/, user_1.default.find({}).exec()];
            case 3:
                users = _a.sent();
                return [4 /*yield*/, items_1.default.find({}).exec()];
            case 4:
                items = _a.sent();
                usersArray_1 = [];
                itemsArray_1 = [];
                users.forEach(function (a) {
                    usersArray_1.push(a._id);
                });
                items.forEach(function (a) {
                    itemsArray_1.push(a._id);
                });
                if (users.length === 0 || items.length === 0) {
                    console.log({
                        status: false,
                        data: "Data User atau Item kosong. Jalankan seed User dan Item terlebih dahulu!",
                    });
                    process.exit(1);
                }
                orderSeed = [];
                for (i = 0; i < 24; i++) {
                    randomUser = getRandomElementCollection(usersArray_1);
                    randomItem = getRandomElementCollection(itemsArray_1);
                    orderSeed.push({
                        userId: randomUser,
                        itemId: randomItem,
                        note: getRandomElement(sampleNotes),
                        status: getRandomElement(statuses),
                    });
                }
                _a.label = 5;
            case 5:
                _a.trys.push([5, 8, , 9]);
                return [4 /*yield*/, orders_1.default.deleteMany({})];
            case 6:
                _a.sent();
                return [4 /*yield*/, orders_1.default.insertMany(orderSeed)];
            case 7:
                _a.sent();
                console.log({
                    status: true,
                    data: "Successfully Inserting dynamic data to Order collection",
                });
                process.exit(0);
                return [3 /*break*/, 9];
            case 8:
                e_1 = _a.sent();
                if (e_1 instanceof Error)
                    console.log({ status: false, data: e_1.message });
                process.exit(1);
                return [3 /*break*/, 9];
            case 9: return [3 /*break*/, 11];
            case 10:
                e_2 = _a.sent();
                if (e_2 instanceof Error)
                    console.log({ status: false, data: e_2.message });
                process.exit(1);
                return [3 /*break*/, 11];
            case 11: return [2 /*return*/];
        }
    });
}); };
exports.seedOrders = seedOrders;
(0, exports.seedOrders)();
