import { Recipe } from "@/types/friggo";
import { brazilianRecipes } from "./brazilianRecipes";
import { receitasMassas } from "./categories/massas";
import { receitasCarnes } from "./categories/carnes";
import { receitasAves } from "./categories/aves";
import { receitasFrutosMar } from "./categories/frutos_do_mar";
import { receitasSopas } from "./categories/sopas";
import { receitasSaladas } from "./categories/saladas";
import { receitasVegetariano } from "./categories/vegetariano";
import { receitasRisotos } from "./categories/risotos";
import { receitasGrelhados } from "./categories/grelhados";
import { receitasDoces } from "./categories/doces";
import { receitasBolos } from "./categories/bolos";
import { receitasPaes } from "./categories/paes";
import { receitasCafeDaManha } from "./categories/cafe_da_manha";
import { receitasFitness } from "./categories/fitness";
import { receitasLanches } from "./categories/lanches";
import { receitasCozinhaAsiatica } from "./categories/comida_asiatica";
import { receitasMexicana } from "./categories/comida_mexicana";
import { receitasVegano } from "./categories/vegano";
import { receitasDocesExtra } from "./categories/doces_extra";
import { receitasCafeManha2 } from "./categories/cafe_manha_extra";
import { receitasBebidas } from "./categories/bebidas";
import { receitasFrangoEspecial } from "./categories/frango_especial";
import { receitasPeixes } from "./categories/peixes";
import { receitasMassasExtra } from "./categories/massas_extra";
import { receitasChurrasco } from "./categories/churrasco_grill";

// Receitas adicionais para completar 1000+
const additionalRecipes: Omit<Recipe, "id" | "usesExpiringItems">[] = [
  // ALMOÇOS ADICIONAIS
  {
    name: "Arroz de Forno",
    description: "Arroz gratinado com queijo",
    type: "lunch",
    ingredients: [
      "arroz cozido",
      "presunto",
      "queijo",
      "creme de leite",
      "milho"
    ],
    instructions: [
      "Misture todos ingredientes",
      "Cubra com queijo",
      "Asse até dourar"
    ],
    prepTime: 40,
    servings: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1512058560366-cd2429555614?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    name: "Macarronada de Forno",
    description: "Macarrão gratinado delicioso",
    type: "lunch",
    ingredients: [
      "macarrão",
      "molho de tomate",
      "carne moída",
      "queijo",
      "orégano"
    ],
    instructions: ["Cozinhe o macarrão", "Faça o molho", "Monte e gratine"],
    prepTime: 50,
    servings: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1563379091339-0efb174b75da?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    name: "Frango Assado com Legumes",
    description: "Frango suculento com vegetais",
    type: "lunch",
    ingredients: ["frango inteiro", "batata", "cenoura", "cebola", "alho"],
    instructions: ["Tempere o frango", "Adicione legumes", "Asse por 1h30"],
    prepTime: 100,
    servings: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    name: "Carne Moída Acebolada",
    description: "Carne moída refogada com cebola",
    type: "lunch",
    ingredients: ["carne moída", "cebola", "alho", "tomate", "sal"],
    instructions: ["Refogue a cebola", "Adicione a carne", "Tempere a gasta"],
    prepTime: 25,
    servings: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    name: "Isca de Fígado",
    description: "Fígado acebolado tradicional",
    type: "lunch",
    ingredients: ["fígado bovino", "cebola", "alho", "limão", "sal"],
    instructions: ["Corte em tiras", "Marine no limão", "Frite com cebola"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Almôndegas ao Sugo",
    description: "Bolinhas de carne com molho",
    type: "lunch",
    ingredients: [
      "carne moída",
      "ovo",
      "farinha de rosca",
      "molho de tomate",
      "cebola"
    ],
    instructions: [
      "Faça as almôndegas",
      "Frite levemente",
      "Finalize no molho"
    ],
    prepTime: 45,
    servings: 6
  },
  {
    name: "Dobradinha",
    description: "Prato tradicional com bucho",
    type: "lunch",
    ingredients: ["bucho", "feijão branco", "chouriço", "tomate", "pimentão"],
    instructions: [
      "Cozinhe o bucho",
      "Refogue com temperos",
      "Adicione feijão"
    ],
    prepTime: 120,
    servings: 6
  },
  {
    name: "Buchada",
    description: "Prato nordestino tradicional",
    type: "lunch",
    ingredients: [
      "estômago de bode",
      "vísceras",
      "temperos nordestinos",
      "coentro"
    ],
    instructions: ["Limpe bem", "Recheie e amarre", "Cozinhe lentamente"],
    prepTime: 180,
    servings: 8
  },
  {
    name: "Sarapatel",
    description: "Prato de miúdos temperado",
    type: "lunch",
    ingredients: ["miúdos de porco", "sangue", "pimenta", "coentro", "cebola"],
    instructions: [
      "Cozinhe os miúdos",
      "Refogue com temperos",
      "Adicione o sangue"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Carne de Sol com Macaxeira",
    description: "Clássico nordestino",
    type: "lunch",
    ingredients: ["carne de sol", "macaxeira", "manteiga de garrafa", "cebola"],
    instructions: [
      "Asse a carne de sol",
      "Cozinhe a macaxeira",
      "Sirva com manteiga"
    ],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Frango com Quiabo",
    description: "Combinação mineira clássica",
    type: "lunch",
    ingredients: ["frango", "quiabo", "alho", "cebola", "coentro"],
    instructions: [
      "Refogue o frango",
      "Adicione quiabo",
      "Cozinhe até desgrudar"
    ],
    prepTime: 50,
    servings: 6
  },
  {
    name: "Pato no Tucupi",
    description: "Prato paraense típico",
    type: "lunch",
    ingredients: ["pato", "tucupi", "jambu", "chicória", "alfavaca"],
    instructions: ["Asse o pato", "Cozinhe no tucupi", "Sirva com jambu"],
    prepTime: 120,
    servings: 8
  },
  {
    name: "Tacacá",
    description: "Caldo paraense",
    type: "lunch",
    ingredients: [
      "goma de tapioca",
      "tucupi",
      "camarão seco",
      "jambu",
      "pimenta"
    ],
    instructions: [
      "Aqueça o tucupi",
      "Adicione goma e camarão",
      "Sirva com jambu"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Arroz de Cuxá",
    description: "Arroz maranhense",
    type: "lunch",
    ingredients: [
      "arroz",
      "vinagreira",
      "camarão seco",
      "gergelim",
      "farinha seca"
    ],
    instructions: [
      "Cozinhe a vinagreira",
      "Misture com arroz",
      "Adicione camarão"
    ],
    prepTime: 45,
    servings: 6
  },
  {
    name: "Barreado",
    description: "Prato paranaense de carne cozida",
    type: "lunch",
    ingredients: [
      "carne bovina",
      "bacon",
      "cominho",
      "louro",
      "farinha de mandioca"
    ],
    instructions: [
      "Cozinhe por 12 horas",
      "Desfie a carne",
      "Sirva com farinha"
    ],
    prepTime: 720,
    servings: 12
  },
  {
    name: "Churrasco Misto",
    description: "Carnes variadas na brasa",
    type: "lunch",
    ingredients: ["picanha", "linguiça", "frango", "costela", "sal grosso"],
    instructions: [
      "Tempere as carnes",
      "Grelhe cada uma no ponto",
      "Sirva com acompanhamentos"
    ],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Pernil Assado",
    description: "Carne de porco natalina",
    type: "lunch",
    ingredients: ["pernil de porco", "laranja", "alho", "vinho branco", "sal"],
    instructions: ["Marine por 24h", "Asse lentamente", "Regue com o molho"],
    prepTime: 300,
    servings: 15
  },
  {
    name: "Chester Recheado",
    description: "Ave natalina especial",
    type: "lunch",
    ingredients: ["chester", "farofa", "bacon", "frutas secas", "temperos"],
    instructions: ["Prepare o recheio", "Recheie a ave", "Asse até dourar"],
    prepTime: 180,
    servings: 10
  },
  {
    name: "Tender Glaceado",
    description: "Presunto natalino",
    type: "lunch",
    ingredients: ["tender", "mel", "mostarda", "cravo", "abacaxi"],
    instructions: [
      "Decore com abacaxi e cravo",
      "Pincele com mel e mostarda",
      "Asse até caramelizar"
    ],
    prepTime: 90,
    servings: 10
  },
  {
    name: "Bacalhau Gratinado",
    description: "Bacalhau com batatas e creme",
    type: "lunch",
    ingredients: ["bacalhau", "batata", "creme de leite", "queijo", "cebola"],
    instructions: ["Dessalgue o bacalhau", "Monte camadas", "Gratine"],
    prepTime: 60,
    servings: 6
  },
  {
    name: "Bacalhoada",
    description: "Bacalhau à portuguesa",
    type: "lunch",
    ingredients: ["bacalhau", "batata", "ovo", "azeitona", "azeite"],
    instructions: [
      "Dessalgue o bacalhau",
      "Cozinhe batatas e ovos",
      "Monte e regue com azeite"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Caldeirada de Peixe",
    description: "Ensopado de peixes variados",
    type: "lunch",
    ingredients: ["peixes variados", "tomate", "batata", "pimentão", "coentro"],
    instructions: [
      "Faça camadas de peixe e legumes",
      "Cozinhe em fogo baixo",
      "Sirva com pirão"
    ],
    prepTime: 50,
    servings: 6
  },
  {
    name: "Peixe ao Molho de Camarão",
    description: "Filé de peixe com camarões",
    type: "lunch",
    ingredients: [
      "filé de peixe",
      "camarão",
      "creme de leite",
      "limão",
      "dill"
    ],
    instructions: ["Grelhe o peixe", "Faça o molho de camarão", "Sirva junto"],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Camarão na Moranga",
    description: "Camarão servido na abóbora",
    type: "lunch",
    ingredients: [
      "camarão",
      "moranga",
      "creme de leite",
      "requeijão",
      "tomate"
    ],
    instructions: [
      "Asse a moranga",
      "Faça o recheio cremoso",
      "Sirva dentro da abóbora"
    ],
    prepTime: 60,
    servings: 6
  },
  {
    name: "Lula Recheada",
    description: "Lula com recheio especial",
    type: "lunch",
    ingredients: ["lula", "camarão", "queijo", "tomate", "vinho branco"],
    instructions: ["Limpe as lulas", "Recheie e feche", "Cozinhe no molho"],
    prepTime: 50,
    servings: 4
  },
  {
    name: "Polvo à Lagareiro",
    description: "Polvo assado com batatas",
    type: "lunch",
    ingredients: ["polvo", "batata", "alho", "azeite", "coentro"],
    instructions: [
      "Cozinhe o polvo",
      "Asse com batatas",
      "Regue com azeite e alho"
    ],
    prepTime: 90,
    servings: 4
  },
  {
    name: "Siri Mole Frito",
    description: "Siri empanado e frito",
    type: "lunch",
    ingredients: ["siri mole", "farinha de trigo", "ovo", "limão", "sal"],
    instructions: ["Limpe os siris", "Empane e frite", "Sirva com limão"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Caranguejo Ensopado",
    description: "Caranguejo com molho",
    type: "lunch",
    ingredients: [
      "caranguejo",
      "tomate",
      "coentro",
      "pimenta",
      "leite de coco"
    ],
    instructions: ["Cozinhe o caranguejo", "Faça o molho", "Sirva com pirão"],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Lagosta Grelhada",
    description: "Lagosta na manteiga",
    type: "lunch",
    ingredients: ["lagosta", "manteiga", "alho", "limão", "salsinha"],
    instructions: [
      "Abra a lagosta",
      "Grelhe com manteiga de alho",
      "Sirva com limão"
    ],
    prepTime: 25,
    servings: 2
  },
  {
    name: "Arroz de Polvo",
    description: "Arroz cremoso com polvo",
    type: "lunch",
    ingredients: ["polvo", "arroz", "tomate", "cebola", "vinho branco"],
    instructions: ["Cozinhe o polvo", "Refogue o arroz", "Misture tudo"],
    prepTime: 60,
    servings: 4
  },
  // LANCHES ADICIONAIS
  {
    name: "Enroladinho de Salsicha",
    description: "Massa com salsicha",
    type: "snack",
    ingredients: ["massa folhada", "salsicha", "ovo", "gergelim"],
    instructions: ["Enrole as salsichas", "Pincele com ovo", "Asse até dourar"],
    prepTime: 30,
    servings: 12
  },
  {
    name: "Pão de Batata",
    description: "Pão fofinho de batata",
    type: "snack",
    ingredients: ["batata", "farinha", "fermento", "ovo", "leite"],
    instructions: ["Cozinhe e amasse a batata", "Misture ingredientes", "Asse"],
    prepTime: 60,
    servings: 12
  },
  {
    name: "Croissant",
    description: "Massa folhada amanteigada",
    type: "snack",
    ingredients: ["farinha", "manteiga", "fermento", "leite", "açúcar"],
    instructions: [
      "Faça a massa folhada",
      "Modele e deixe crescer",
      "Asse até dourar"
    ],
    prepTime: 180,
    servings: 8
  },
  {
    name: "Pretzel",
    description: "Pão alemão salgado",
    type: "snack",
    ingredients: ["farinha", "fermento", "água", "sal grosso", "bicarbonato"],
    instructions: [
      "Faça a massa",
      "Modele os pretzels",
      "Mergulhe em água com bicarbonato e asse"
    ],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Bruschetta",
    description: "Torrada italiana",
    type: "snack",
    ingredients: ["pão italiano", "tomate", "manjericão", "alho", "azeite"],
    instructions: [
      "Toste o pão",
      "Cubra com tomate temperado",
      "Finalize com manjericão"
    ],
    prepTime: 15,
    servings: 8
  },
  {
    name: "Wrap de Frango",
    description: "Tortilha recheada com frango",
    type: "snack",
    ingredients: [
      "tortilha",
      "frango grelhado",
      "alface",
      "tomate",
      "maionese"
    ],
    instructions: ["Grelhe o frango", "Monte o wrap", "Enrole e sirva"],
    prepTime: 20,
    servings: 2
  },
  {
    name: "Hambúrguer Artesanal",
    description: "Hambúrguer gourmet caseiro",
    type: "snack",
    ingredients: [
      "carne moída",
      "pão brioche",
      "queijo",
      "bacon",
      "alface",
      "tomate"
    ],
    instructions: [
      "Faça os hambúrgueres",
      "Grelhe e monte",
      "Sirva com batatas"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Sanduíche de Pernil",
    description: "Lanche de carne de porco",
    type: "snack",
    ingredients: [
      "pernil desfiado",
      "pão francês",
      "maionese",
      "alface",
      "tomate"
    ],
    instructions: ["Aqueça o pernil", "Monte o sanduíche", "Sirva quente"],
    prepTime: 10,
    servings: 4
  },
  {
    name: "X-Tudo",
    description: "Hambúrguer completo brasileiro",
    type: "snack",
    ingredients: [
      "hambúrguer",
      "pão",
      "ovo",
      "bacon",
      "queijo",
      "presunto",
      "milho",
      "batata palha"
    ],
    instructions: [
      "Monte com todos ingredientes",
      "Grelhe o hambúrguer",
      "Sirva quente"
    ],
    prepTime: 20,
    servings: 1
  },
  {
    name: "Salgado Assado Misto",
    description: "Variedade de salgados",
    type: "snack",
    ingredients: ["massa de salgado", "frango", "carne", "queijo", "calabresa"],
    instructions: ["Prepare a massa", "Faça os recheios", "Monte e asse"],
    prepTime: 90,
    servings: 30
  },
  {
    name: "Torta Salgada de Frango",
    description: "Torta de liquidificador",
    type: "snack",
    ingredients: ["farinha", "leite", "ovos", "frango", "milho", "ervilha"],
    instructions: ["Bata a massa", "Faça o recheio", "Asse por 40min"],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Quiche Lorraine",
    description: "Torta francesa clássica",
    type: "snack",
    ingredients: [
      "massa podre",
      "bacon",
      "queijo gruyère",
      "creme de leite",
      "ovos"
    ],
    instructions: ["Forre a forma", "Adicione recheio", "Asse até firmar"],
    prepTime: 50,
    servings: 8
  },
  {
    name: "Pizza de Frigideira",
    description: "Pizza rápida",
    type: "snack",
    ingredients: [
      "farinha",
      "fermento",
      "molho de tomate",
      "queijo",
      "orégano"
    ],
    instructions: [
      "Faça a massa",
      "Cozinhe na frigideira",
      "Adicione cobertura e gratine"
    ],
    prepTime: 30,
    servings: 2
  },
  {
    name: "Calzone",
    description: "Pizza fechada",
    type: "snack",
    ingredients: ["massa de pizza", "queijo", "presunto", "tomate", "orégano"],
    instructions: ["Abra a massa", "Recheie e feche", "Asse até dourar"],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Focaccia",
    description: "Pão italiano achatado",
    type: "snack",
    ingredients: ["farinha", "fermento", "azeite", "alecrim", "sal grosso"],
    instructions: [
      "Faça a massa",
      "Deixe crescer",
      "Asse com azeite e temperos"
    ],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Chips de Batata Doce",
    description: "Snack saudável",
    type: "snack",
    ingredients: ["batata doce", "azeite", "sal", "páprica"],
    instructions: ["Corte fino", "Tempere", "Asse até crocante"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Nachos com Guacamole",
    description: "Aperitivo mexicano",
    type: "snack",
    ingredients: [
      "tortilha chips",
      "abacate",
      "tomate",
      "cebola",
      "limão",
      "coentro"
    ],
    instructions: [
      "Faça o guacamole",
      "Sirva com nachos",
      "Adicione queijo derretido"
    ],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Dadinho de Tapioca",
    description: "Cubos de tapioca com queijo",
    type: "snack",
    ingredients: ["tapioca", "queijo coalho", "leite", "sal"],
    instructions: ["Cozinhe a tapioca com queijo", "Corte em cubos", "Frite"],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Bolinho de Arroz",
    description: "Aproveitamento de arroz",
    type: "snack",
    ingredients: ["arroz cozido", "ovo", "farinha", "salsinha", "queijo"],
    instructions: ["Misture tudo", "Modele bolinhos", "Frite"],
    prepTime: 25,
    servings: 15
  },
  {
    name: "Croquete de Carne",
    description: "Bolinho empanado",
    type: "snack",
    ingredients: ["carne moída", "batata", "ovo", "farinha de rosca"],
    instructions: [
      "Faça a massa com batata",
      "Recheie com carne",
      "Empane e frite"
    ],
    prepTime: 50,
    servings: 20
  },
  // CAFÉS DA MANHÃ
  {
    name: "Panqueca Americana",
    description: "Panquecas fofinhas",
    type: "lanche",
    ingredients: ["farinha", "ovo", "leite", "fermento", "mel", "manteiga"],
    instructions: ["Bata a massa", "Cozinhe em frigideira", "Sirva com mel"],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Waffle",
    description: "Waffle crocante",
    type: "lanche",
    ingredients: ["farinha", "ovo", "leite", "manteiga", "fermento"],
    instructions: [
      "Prepare a massa",
      "Cozinhe na waffleira",
      "Sirva com frutas"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "French Toast",
    description: "Rabanada doce",
    type: "lanche",
    ingredients: ["pão", "ovo", "leite", "canela", "açúcar"],
    instructions: ["Mergulhe o pão", "Frite em manteiga", "Polvilhe canela"],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Ovos Mexidos",
    description: "Ovos cremosos",
    type: "lanche",
    ingredients: ["ovos", "manteiga", "leite", "sal", "cebolinha"],
    instructions: ["Bata os ovos", "Cozinhe mexendo", "Finalize com cebolinha"],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Omelete Recheada",
    description: "Omelete com diversos recheios",
    type: "lanche",
    ingredients: ["ovos", "queijo", "presunto", "tomate", "cebola"],
    instructions: ["Bata os ovos", "Cozinhe e recheie", "Dobre e sirva"],
    prepTime: 15,
    servings: 2
  },
  {
    name: "Ovos Benedict",
    description: "Ovos pochê com molho holandês",
    type: "lanche",
    ingredients: ["ovos", "muffin inglês", "bacon", "manteiga", "limão"],
    instructions: [
      "Faça ovos pochê",
      "Prepare molho holandês",
      "Monte e sirva"
    ],
    prepTime: 30,
    servings: 2
  },
  {
    name: "Shakshuka",
    description: "Ovos no molho de tomate",
    type: "lanche",
    ingredients: ["ovos", "tomate", "pimentão", "cebola", "cominho"],
    instructions: ["Faça o molho", "Adicione os ovos", "Cozinhe até firmar"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Açaí na Tigela",
    description: "Bowl de açaí com frutas",
    type: "lanche",
    ingredients: ["polpa de açaí", "banana", "granola", "mel", "morango"],
    instructions: ["Bata o açaí", "Coloque na tigela", "Decore com frutas"],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Smoothie de Frutas",
    description: "Vitamina nutritiva",
    type: "lanche",
    ingredients: ["banana", "morango", "leite", "mel", "aveia"],
    instructions: ["Bata tudo no liquidificador", "Sirva gelado"],
    prepTime: 5,
    servings: 2
  },
  {
    name: "Granola Caseira",
    description: "Mix crocante de cereais",
    type: "lanche",
    ingredients: ["aveia", "mel", "castanhas", "coco", "frutas secas"],
    instructions: ["Misture ingredientes", "Asse mexendo", "Deixe esfriar"],
    prepTime: 40,
    servings: 20
  },
  {
    name: "Mingau de Aveia",
    description: "Café nutritivo",
    type: "lanche",
    ingredients: ["aveia", "leite", "mel", "canela", "frutas"],
    instructions: [
      "Cozinhe a aveia no leite",
      "Adoce a gosto",
      "Sirva com frutas"
    ],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Crepioca",
    description: "Crepe de tapioca com ovo",
    type: "lanche",
    ingredients: ["tapioca", "ovo", "queijo", "presunto"],
    instructions: ["Misture tapioca e ovo", "Cozinhe na frigideira", "Recheie"],
    prepTime: 10,
    servings: 1
  },
  {
    name: "Cuscuz Nordestino",
    description: "Cuscuz de milho",
    type: "lanche",
    ingredients: ["flocão de milho", "água", "sal", "manteiga"],
    instructions: [
      "Hidrate o flocão",
      "Cozinhe na cuscuzeira",
      "Sirva com manteiga"
    ],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Tapioca com Coco",
    description: "Tapioca doce",
    type: "lanche",
    ingredients: [
      "goma de tapioca",
      "coco ralado",
      "leite condensado",
      "manteiga"
    ],
    instructions: ["Hidrate a goma", "Faça a tapioca", "Recheie com coco"],
    prepTime: 15,
    servings: 1
  },
  {
    name: "Pão na Chapa",
    description: "Pão com manteiga grelhado",
    type: "lanche",
    ingredients: ["pão francês", "manteiga", "café"],
    instructions: ["Abra o pão", "Passe manteiga", "Grelhe na chapa"],
    prepTime: 5,
    servings: 1
  },
  {
    name: "Vitamina de Banana",
    description: "Shake energético",
    type: "lanche",
    ingredients: ["banana", "leite", "aveia", "mel"],
    instructions: ["Bata tudo no liquidificador", "Sirva gelado"],
    prepTime: 5,
    servings: 2
  },
  {
    name: "Banana com Canela",
    description: "Lanche saudável",
    type: "lanche",
    ingredients: ["banana", "canela", "mel"],
    instructions: ["Corte a banana", "Polvilhe canela", "Regue com mel"],
    prepTime: 5,
    servings: 1
  },
  {
    name: "Overnight Oats",
    description: "Aveia de um dia para o outro",
    type: "lanche",
    ingredients: ["aveia", "iogurte", "leite", "chia", "frutas"],
    instructions: [
      "Misture ingredientes",
      "Deixe na geladeira",
      "Sirva com frutas"
    ],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Bolo de Caneca",
    description: "Bolo rápido no micro-ondas",
    type: "lanche",
    ingredients: ["farinha", "ovo", "leite", "açúcar", "chocolate em pó"],
    instructions: [
      "Misture na caneca",
      "Micro-ondas 2 minutos",
      "Sirva quente"
    ],
    prepTime: 5,
    servings: 1
  },
  {
    name: "Torrada com Abacate",
    description: "Avocado toast saudável",
    type: "lanche",
    ingredients: ["pão integral", "abacate", "ovo", "limão", "sal"],
    instructions: ["Toste o pão", "Amasse o abacate", "Monte e sirva"],
    prepTime: 10,
    servings: 2
  },
  // SOBREMESAS ADICIONAIS
  {
    name: "Bolo de Chocolate",
    description: "Bolo fofinho de chocolate",
    type: "dessert",
    ingredients: [
      "farinha",
      "chocolate em pó",
      "ovos",
      "açúcar",
      "leite",
      "manteiga"
    ],
    instructions: [
      "Bata os ingredientes",
      "Asse por 40min",
      "Cubra com cobertura"
    ],
    prepTime: 60,
    servings: 12
  },
  {
    name: "Torta de Limão",
    description: "Torta refrescante",
    type: "dessert",
    ingredients: [
      "bolacha",
      "manteiga",
      "leite condensado",
      "suco de limão",
      "claras"
    ],
    instructions: ["Faça a base", "Misture recheio", "Cubra com suspiro"],
    prepTime: 30,
    servings: 10
  },
  {
    name: "Cheesecake",
    description: "Torta de cream cheese",
    type: "dessert",
    ingredients: [
      "cream cheese",
      "creme de leite",
      "açúcar",
      "bolacha",
      "geleia"
    ],
    instructions: ["Faça a base", "Bata o recheio", "Leve à geladeira"],
    prepTime: 40,
    servings: 12
  },
  {
    name: "Pavê de Chocolate",
    description: "Sobremesa em camadas",
    type: "dessert",
    ingredients: [
      "bolacha champanhe",
      "creme de chocolate",
      "chantilly",
      "leite"
    ],
    instructions: ["Faça o creme", "Monte camadas", "Decore com chantilly"],
    prepTime: 45,
    servings: 12
  },
  {
    name: "Manjar de Coco",
    description: "Pudim branco de coco",
    type: "dessert",
    ingredients: [
      "leite de coco",
      "leite",
      "açúcar",
      "amido de milho",
      "ameixa"
    ],
    instructions: [
      "Cozinhe todos ingredientes",
      "Coloque em forma",
      "Sirva com ameixa"
    ],
    prepTime: 30,
    servings: 8
  },
  {
    name: "Romeu e Julieta na Taça",
    description: "Goiabada com queijo na taça",
    type: "dessert",
    ingredients: ["goiabada", "cream cheese", "biscoito", "hortelã"],
    instructions: ["Monte camadas", "Decore com hortelã", "Sirva gelado"],
    prepTime: 15,
    servings: 6
  },
  {
    name: "Mousse de Chocolate",
    description: "Sobremesa aerada",
    type: "dessert",
    ingredients: ["chocolate", "creme de leite", "ovos", "açúcar"],
    instructions: [
      "Derreta o chocolate",
      "Bata as claras",
      "Misture delicadamente"
    ],
    prepTime: 30,
    servings: 6
  },
  {
    name: "Tiramisù",
    description: "Sobremesa italiana",
    type: "dessert",
    ingredients: ["mascarpone", "café", "biscoito champanhe", "cacau", "ovo"],
    instructions: ["Faça o creme", "Monte camadas", "Polvilhe cacau"],
    prepTime: 40,
    servings: 8
  },
  {
    name: "Profiteroles",
    description: "Bomba de chocolate",
    type: "dessert",
    ingredients: ["água", "manteiga", "farinha", "ovos", "chocolate"],
    instructions: [
      "Faça a massa choux",
      "Asse e recheie",
      "Cubra com chocolate"
    ],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Crème Brûlée",
    description: "Creme com açúcar queimado",
    type: "dessert",
    ingredients: ["gemas", "creme de leite", "açúcar", "baunilha"],
    instructions: [
      "Faça o creme",
      "Asse em banho-maria",
      "Queime açúcar por cima"
    ],
    prepTime: 50,
    servings: 6
  },
  {
    name: "Petit Gateau",
    description: "Bolo com centro derretido",
    type: "dessert",
    ingredients: ["chocolate", "manteiga", "ovos", "farinha", "açúcar"],
    instructions: [
      "Derreta chocolate",
      "Misture ingredientes",
      "Asse rapidamente"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Banoffee",
    description: "Torta de banana e doce de leite",
    type: "dessert",
    ingredients: [
      "bolacha",
      "doce de leite",
      "banana",
      "chantilly",
      "chocolate"
    ],
    instructions: ["Monte a base", "Adicione camadas", "Decore com chantilly"],
    prepTime: 30,
    servings: 10
  },
  {
    name: "Churros",
    description: "Massa frita com doce de leite",
    type: "dessert",
    ingredients: [
      "água",
      "farinha",
      "sal",
      "açúcar",
      "canela",
      "doce de leite"
    ],
    instructions: ["Faça a massa", "Frite em espiral", "Passe no açúcar"],
    prepTime: 40,
    servings: 20
  },
  {
    name: "Sonho",
    description: "Pão doce recheado",
    type: "dessert",
    ingredients: ["farinha", "fermento", "ovos", "açúcar", "creme"],
    instructions: ["Faça a massa", "Frite e recheie", "Passe no açúcar"],
    prepTime: 90,
    servings: 15
  },
  {
    name: "Rabanada",
    description: "Pão natalino",
    type: "dessert",
    ingredients: ["pão", "leite", "ovos", "canela", "açúcar"],
    instructions: ["Mergulhe o pão", "Frite até dourar", "Passe no açúcar"],
    prepTime: 30,
    servings: 10
  },
  {
    name: "Canjica",
    description: "Sobremesa de milho",
    type: "dessert",
    ingredients: ["milho branco", "leite", "leite de coco", "açúcar", "canela"],
    instructions: ["Cozinhe o milho", "Adicione leites", "Sirva com canela"],
    prepTime: 120,
    servings: 10
  },
  {
    name: "Arroz Doce",
    description: "Arroz cremoso adoçado",
    type: "dessert",
    ingredients: ["arroz", "leite", "açúcar", "leite condensado", "canela"],
    instructions: [
      "Cozinhe o arroz no leite",
      "Adicione açúcar",
      "Polvilhe canela"
    ],
    prepTime: 40,
    servings: 8
  },
  {
    name: "Mungunzá",
    description: "Canjica nordestina",
    type: "dessert",
    ingredients: ["milho branco", "leite de coco", "açúcar", "cravo", "canela"],
    instructions: [
      "Cozinhe o milho",
      "Adicione leite de coco",
      "Tempere com especiarias"
    ],
    prepTime: 120,
    servings: 10
  },
  {
    name: "Curau",
    description: "Creme de milho verde",
    type: "dessert",
    ingredients: ["milho verde", "leite", "açúcar", "canela", "coco ralado"],
    instructions: ["Bata o milho", "Cozinhe até engrossar", "Sirva com canela"],
    prepTime: 30,
    servings: 8
  },
  {
    name: "Bolo Gelado",
    description: "Bolo molhado com leite",
    type: "dessert",
    ingredients: [
      "massa de bolo",
      "leite de coco",
      "leite condensado",
      "coco ralado"
    ],
    instructions: ["Asse o bolo", "Faça furos", "Despeje o molho"],
    prepTime: 50,
    servings: 15
  },
  // BEBIDAS
  {
    name: "Suco de Laranja",
    description: "Suco natural refrescante",
    type: "lanche",
    ingredients: ["laranja", "açúcar", "água"],
    instructions: ["Esprema as laranjas", "Adoce a gosto", "Sirva gelado"],
    prepTime: 10,
    servings: 4
  },
  {
    name: "Limonada Suíça",
    description: "Limão batido cremoso",
    type: "lanche",
    ingredients: ["limão", "leite condensado", "água", "gelo"],
    instructions: ["Bata tudo no liquidificador", "Coe e sirva"],
    prepTime: 10,
    servings: 4
  },
  {
    name: "Café com Leite",
    description: "Bebida tradicional brasileira",
    type: "lanche",
    ingredients: ["café", "leite", "açúcar"],
    instructions: ["Prepare o café", "Adicione leite quente", "Adoce a gosto"],
    prepTime: 5,
    servings: 1
  },
  {
    name: "Chocolate Quente",
    description: "Bebida reconfortante",
    type: "dessert",
    ingredients: ["chocolate em pó", "leite", "açúcar", "canela"],
    instructions: ["Aqueça o leite", "Misture o chocolate", "Sirva quente"],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Cappuccino",
    description: "Café com espuma de leite",
    type: "lanche",
    ingredients: ["café expresso", "leite", "canela", "chocolate em pó"],
    instructions: ["Faça o café", "Espume o leite", "Polvilhe canela"],
    prepTime: 10,
    servings: 1
  },
  {
    name: "Caipirinha",
    description: "Drink brasileiro clássico",
    type: "lunch",
    ingredients: ["limão", "cachaça", "açúcar", "gelo"],
    instructions: ["Macere o limão", "Adicione cachaça e gelo", "Misture bem"],
    prepTime: 5,
    servings: 1
  },
  {
    name: "Batida de Coco",
    description: "Drink tropical cremoso",
    type: "lunch",
    ingredients: ["leite de coco", "cachaça", "leite condensado", "gelo"],
    instructions: ["Bata tudo no liquidificador", "Sirva gelado"],
    prepTime: 5,
    servings: 4
  },
  {
    name: "Quentão",
    description: "Bebida quente junina",
    type: "lunch",
    ingredients: ["cachaça", "gengibre", "cravo", "canela", "limão", "açúcar"],
    instructions: ["Ferva os temperos", "Adicione cachaça", "Sirva quente"],
    prepTime: 20,
    servings: 10
  },
  {
    name: "Vinho Quente",
    description: "Bebida de inverno",
    type: "lunch",
    ingredients: ["vinho tinto", "laranja", "canela", "cravo", "açúcar"],
    instructions: ["Aqueça o vinho", "Adicione temperos", "Sirva quente"],
    prepTime: 20,
    servings: 8
  },
  {
    name: "Guaraná Natural",
    description: "Refresco de guaraná",
    type: "lanche",
    ingredients: ["xarope de guaraná", "água com gás", "limão", "gelo"],
    instructions: [
      "Misture o xarope",
      "Adicione água gaseificada",
      "Sirva gelado"
    ],
    prepTime: 5,
    servings: 4
  },
  // SOPAS E CALDOS
  {
    name: "Caldo Verde",
    description: "Sopa portuguesa com couve",
    type: "lunch",
    ingredients: ["batata", "linguiça calabresa", "couve", "cebola", "alho"],
    instructions: [
      "Cozinhe as batatas",
      "Bata e adicione couve",
      "Sirva com linguiça"
    ],
    prepTime: 40,
    servings: 6
  },
  {
    name: "Sopa de Legumes",
    description: "Sopa nutritiva variada",
    type: "lunch",
    ingredients: ["batata", "cenoura", "chuchu", "carne", "macarrão"],
    instructions: ["Cozinhe a carne", "Adicione legumes", "Sirva quente"],
    prepTime: 50,
    servings: 6
  },
  {
    name: "Canja de Galinha",
    description: "Caldo reconfortante",
    type: "lunch",
    ingredients: ["frango", "arroz", "cenoura", "salsinha", "cebola"],
    instructions: [
      "Cozinhe o frango",
      "Adicione arroz",
      "Finalize com salsinha"
    ],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Sopa de Feijão",
    description: "Sopa encorpada",
    type: "lunch",
    ingredients: ["feijão", "macarrão", "bacon", "couve", "linguiça"],
    instructions: ["Cozinhe o feijão", "Bata metade", "Adicione macarrão"],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Caldinho de Feijão",
    description: "Aperitivo em copinho",
    type: "snack",
    ingredients: ["feijão", "bacon", "torresmo", "pimenta", "coentro"],
    instructions: [
      "Cozinhe o feijão",
      "Bata até cremoso",
      "Sirva com torresmo"
    ],
    prepTime: 45,
    servings: 10
  },
  {
    name: "Caldo de Mocotó",
    description: "Caldo nutritivo tradicional",
    type: "lunch",
    ingredients: ["mocotó", "feijão branco", "couve", "alho", "cebola"],
    instructions: ["Cozinhe por horas", "Desosse o mocotó", "Sirva com couve"],
    prepTime: 240,
    servings: 8
  },
  {
    name: "Sopa de Abóbora",
    description: "Sopa cremosa",
    type: "lunch",
    ingredients: ["abóbora", "cebola", "alho", "creme de leite", "gengibre"],
    instructions: [
      "Cozinhe a abóbora",
      "Bata até cremoso",
      "Finalize com creme"
    ],
    prepTime: 35,
    servings: 6
  },
  {
    name: "Sopa de Ervilha",
    description: "Sopa verde nutritiva",
    type: "lunch",
    ingredients: ["ervilha seca", "bacon", "cebola", "cenoura", "batata"],
    instructions: ["Deixe de molho", "Cozinhe com legumes", "Bata e sirva"],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Creme de Milho",
    description: "Sopa doce e cremosa",
    type: "lunch",
    ingredients: ["milho", "leite", "cebola", "manteiga", "salsinha"],
    instructions: [
      "Refogue a cebola",
      "Adicione milho e leite",
      "Bata e sirva"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Sopa de Cebola",
    description: "Sopa gratinada francesa",
    type: "lunch",
    ingredients: [
      "cebola",
      "caldo de carne",
      "pão",
      "queijo gruyère",
      "manteiga"
    ],
    instructions: [
      "Caramelize cebolas",
      "Adicione caldo",
      "Gratine com queijo"
    ],
    prepTime: 50,
    servings: 6
  },
  // SALADAS
  {
    name: "Salada Caesar",
    description: "Salada clássica americana",
    type: "lunch",
    ingredients: [
      "alface romana",
      "parmesão",
      "croutons",
      "frango",
      "molho caesar"
    ],
    instructions: [
      "Monte a salada",
      "Adicione frango grelhado",
      "Regue com molho"
    ],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Salada Caprese",
    description: "Salada italiana simples",
    type: "lunch",
    ingredients: [
      "tomate",
      "mussarela de búfala",
      "manjericão",
      "azeite",
      "sal"
    ],
    instructions: ["Corte em fatias", "Monte alternando", "Regue com azeite"],
    prepTime: 10,
    servings: 4
  },
  {
    name: "Salada Grega",
    description: "Salada mediterrânea",
    type: "lunch",
    ingredients: ["pepino", "tomate", "queijo feta", "azeitona", "cebola roxa"],
    instructions: [
      "Corte os ingredientes",
      "Misture tudo",
      "Tempere com azeite"
    ],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Salada Tropical",
    description: "Salada com frutas",
    type: "lunch",
    ingredients: ["alface", "manga", "peito de peru", "queijo branco", "nozes"],
    instructions: ["Monte a salada", "Adicione frutas", "Finalize com molho"],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Salada de Grão de Bico",
    description: "Salada proteica",
    type: "lunch",
    ingredients: ["grão de bico", "tomate", "pepino", "cebola", "salsinha"],
    instructions: ["Cozinhe o grão de bico", "Misture com vegetais", "Tempere"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Salpicão",
    description: "Salada brasileira festiva",
    type: "lunch",
    ingredients: [
      "frango desfiado",
      "cenoura",
      "maçã",
      "uva passa",
      "maionese",
      "batata palha"
    ],
    instructions: [
      "Cozinhe o frango",
      "Misture ingredientes",
      "Cubra com batata palha"
    ],
    prepTime: 40,
    servings: 8
  },
  {
    name: "Salada de Maionese",
    description: "Acompanhamento brasileiro",
    type: "lunch",
    ingredients: ["batata", "cenoura", "ervilha", "maionese", "salsinha"],
    instructions: ["Cozinhe legumes", "Corte em cubos", "Misture com maionese"],
    prepTime: 40,
    servings: 8
  },
  {
    name: "Tabule",
    description: "Salada árabe de trigo",
    type: "lunch",
    ingredients: [
      "trigo para quibe",
      "tomate",
      "pepino",
      "hortelã",
      "salsinha",
      "limão"
    ],
    instructions: ["Hidrate o trigo", "Pique os vegetais", "Tempere com limão"],
    prepTime: 20,
    servings: 6
  },
  {
    name: "Coleslaw",
    description: "Salada de repolho americana",
    type: "lunch",
    ingredients: ["repolho", "cenoura", "maionese", "açúcar", "vinagre"],
    instructions: [
      "Corte em tiras finas",
      "Misture o molho",
      "Deixe descansar"
    ],
    prepTime: 15,
    servings: 6
  },
  {
    name: "Salada Russa",
    description: "Legumes com maionese",
    type: "lunch",
    ingredients: ["batata", "cenoura", "vagem", "ervilha", "maionese", "maçã"],
    instructions: [
      "Cozinhe os legumes",
      "Corte em cubos",
      "Misture com maionese"
    ],
    prepTime: 45,
    servings: 8
  },
  // MASSAS ADICIONAIS
  {
    name: "Nhoque de Batata",
    description: "Massa de batata italiana",
    type: "lunch",
    ingredients: ["batata", "farinha", "ovo", "molho de tomate", "parmesão"],
    instructions: [
      "Cozinhe e amasse batatas",
      "Faça a massa",
      "Cozinhe e sirva com molho"
    ],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Ravióli de Ricota",
    description: "Massa recheada",
    type: "lunch",
    ingredients: [
      "massa fresca",
      "ricota",
      "espinafre",
      "molho branco",
      "parmesão"
    ],
    instructions: ["Faça o recheio", "Monte os raviólis", "Cozinhe e sirva"],
    prepTime: 90,
    servings: 4
  },
  {
    name: "Canelone",
    description: "Tubos de massa recheados",
    type: "lunch",
    ingredients: [
      "massa de canelone",
      "carne moída",
      "molho de tomate",
      "molho branco",
      "queijo"
    ],
    instructions: [
      "Prepare os recheios",
      "Monte os canelones",
      "Asse com molhos"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Fetuccine Alfredo",
    description: "Massa cremosa",
    type: "lunch",
    ingredients: [
      "fetuccine",
      "creme de leite",
      "parmesão",
      "manteiga",
      "alho"
    ],
    instructions: [
      "Cozinhe a massa",
      "Faça o molho cremoso",
      "Misture e sirva"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Espaguete ao Alho e Óleo",
    description: "Massa simples e saborosa",
    type: "lunch",
    ingredients: ["espaguete", "alho", "azeite", "pimenta", "salsinha"],
    instructions: ["Cozinhe a massa", "Frite alho no azeite", "Misture tudo"],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Carbonara",
    description: "Massa italiana com bacon",
    type: "lunch",
    ingredients: ["espaguete", "bacon", "gema", "parmesão", "pimenta"],
    instructions: ["Cozinhe a massa", "Frite o bacon", "Misture com gemas"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Talharim ao Molho Branco",
    description: "Massa com molho cremoso",
    type: "lunch",
    ingredients: ["talharim", "leite", "farinha", "manteiga", "noz moscada"],
    instructions: ["Cozinhe a massa", "Faça o molho branco", "Misture e sirva"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Penne ao Pesto",
    description: "Massa com molho verde",
    type: "lunch",
    ingredients: [
      "penne",
      "manjericão",
      "parmesão",
      "alho",
      "azeite",
      "castanha"
    ],
    instructions: ["Faça o pesto", "Cozinhe a massa", "Misture tudo"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Macarrão com Brócolis",
    description: "Massa saudável",
    type: "lunch",
    ingredients: ["macarrão", "brócolis", "alho", "azeite", "parmesão"],
    instructions: [
      "Cozinhe massa e brócolis",
      "Refogue com alho",
      "Finalize com queijo"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Fusilli com Atum",
    description: "Massa rápida proteica",
    type: "lunch",
    ingredients: ["fusilli", "atum", "tomate", "azeitona", "alcaparra"],
    instructions: [
      "Cozinhe a massa",
      "Misture os ingredientes",
      "Sirva frio ou quente"
    ],
    prepTime: 20,
    servings: 4
  },
  // RISOTOS
  {
    name: "Risoto de Cogumelos",
    description: "Arroz cremoso com funghi",
    type: "lunch",
    ingredients: [
      "arroz arbóreo",
      "cogumelos",
      "vinho branco",
      "caldo de legumes",
      "parmesão"
    ],
    instructions: [
      "Refogue o arroz",
      "Adicione caldo aos poucos",
      "Finalize com queijo"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Risoto de Limão Siciliano",
    description: "Risoto cítrico refrescante",
    type: "lunch",
    ingredients: [
      "arroz arbóreo",
      "limão siciliano",
      "caldo de legumes",
      "parmesão",
      "manteiga"
    ],
    instructions: [
      "Faça o risoto base",
      "Adicione raspas de limão",
      "Finalize com suco"
    ],
    prepTime: 35,
    servings: 4
  },
  {
    name: "Risoto de Açafrão",
    description: "Risoto amarelo aromático",
    type: "lunch",
    ingredients: [
      "arroz arbóreo",
      "açafrão",
      "caldo de frango",
      "vinho branco",
      "parmesão"
    ],
    instructions: ["Dissolva o açafrão", "Faça o risoto", "Sirva cremoso"],
    prepTime: 35,
    servings: 4
  },
  {
    name: "Risoto de Abóbora",
    description: "Risoto doce e cremoso",
    type: "lunch",
    ingredients: ["arroz arbóreo", "abóbora", "sálvia", "parmesão", "manteiga"],
    instructions: ["Cozinhe a abóbora", "Faça o risoto", "Misture tudo"],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Risoto de Frutos do Mar",
    description: "Risoto com camarão e lula",
    type: "lunch",
    ingredients: ["arroz arbóreo", "camarão", "lula", "vinho branco", "tomate"],
    instructions: [
      "Prepare os frutos do mar",
      "Faça o risoto",
      "Misture no final"
    ],
    prepTime: 45,
    servings: 4
  },
  // CARNES ASSADAS E GRELHADAS
  {
    name: "Maminha Assada",
    description: "Carne bovina suculenta",
    type: "lunch",
    ingredients: ["maminha", "sal grosso", "alho", "cebola", "vinho"],
    instructions: [
      "Tempere a carne",
      "Sele em alta temperatura",
      "Asse até o ponto"
    ],
    prepTime: 60,
    servings: 6
  },
  {
    name: "Contrafilé na Chapa",
    description: "Bife grelhado",
    type: "lunch",
    ingredients: ["contrafilé", "sal", "alho", "manteiga"],
    instructions: [
      "Tempere o bife",
      "Grelhe em alta temperatura",
      "Finalize com manteiga"
    ],
    prepTime: 15,
    servings: 2
  },
  {
    name: "Alcatra Recheada",
    description: "Carne bovina recheada",
    type: "lunch",
    ingredients: ["alcatra", "bacon", "queijo", "cenoura", "temperos"],
    instructions: ["Abra a carne", "Recheie e enrole", "Asse até dourar"],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Cupim na Pressão",
    description: "Carne gordurosa macia",
    type: "lunch",
    ingredients: ["cupim", "cerveja", "cebola", "alho", "louro"],
    instructions: [
      "Tempere o cupim",
      "Cozinhe na pressão 1h",
      "Finalize no forno"
    ],
    prepTime: 90,
    servings: 8
  },
  {
    name: "Filé Mignon ao Molho Madeira",
    description: "Carne nobre com molho",
    type: "lunch",
    ingredients: [
      "filé mignon",
      "vinho madeira",
      "champignon",
      "creme de leite",
      "manteiga"
    ],
    instructions: ["Grelhe os filés", "Faça o molho", "Sirva regado"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Bife a Cavalo",
    description: "Bife com ovo frito",
    type: "lunch",
    ingredients: ["bife", "ovo", "sal", "óleo"],
    instructions: ["Frite o bife", "Frite o ovo", "Sirva junto"],
    prepTime: 15,
    servings: 2
  },
  {
    name: "Carne Louca",
    description: "Carne desfiada temperada",
    type: "lunch",
    ingredients: ["músculo", "pimentão", "cebola", "alho", "molho inglês"],
    instructions: [
      "Cozinhe até desmanchar",
      "Desfie e refogue",
      "Sirva no pão"
    ],
    prepTime: 180,
    servings: 10
  },
  {
    name: "Carne Assada com Cerveja",
    description: "Carne de panela especial",
    type: "lunch",
    ingredients: ["coxão duro", "cerveja preta", "cebola", "alho", "louro"],
    instructions: ["Sele a carne", "Cozinhe na cerveja", "Sirva com molho"],
    prepTime: 120,
    servings: 6
  },
  {
    name: "Picadinho de Carne",
    description: "Carne em cubos com legumes",
    type: "lunch",
    ingredients: [
      "carne em cubos",
      "batata",
      "cenoura",
      "ervilha",
      "molho de tomate"
    ],
    instructions: ["Refogue a carne", "Adicione legumes", "Cozinhe até macios"],
    prepTime: 45,
    servings: 6
  },
  {
    name: "Javali Assado",
    description: "Carne exótica saborosa",
    type: "lunch",
    ingredients: [
      "carne de javali",
      "vinho tinto",
      "alecrim",
      "alho",
      "mostarda"
    ],
    instructions: ["Marine a carne", "Asse lentamente", "Sirva com molho"],
    prepTime: 180,
    servings: 8
  },
  // FRANGO VARIADOS
  {
    name: "Frango à Passarinho",
    description: "Frango frito em pedaços",
    type: "lunch",
    ingredients: ["frango", "limão", "alho", "farinha", "óleo"],
    instructions: ["Marine o frango", "Empane levemente", "Frite até dourar"],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Coxa de Frango Recheada",
    description: "Coxa com recheio cremoso",
    type: "lunch",
    ingredients: ["coxa de frango", "catupiry", "bacon", "temperos"],
    instructions: ["Dessosse as coxas", "Recheie e enrole", "Asse até dourar"],
    prepTime: 60,
    servings: 6
  },
  {
    name: "Frango ao Curry",
    description: "Frango com especiarias indianas",
    type: "lunch",
    ingredients: ["frango", "curry", "leite de coco", "cebola", "tomate"],
    instructions: [
      "Refogue o frango",
      "Adicione curry e leite de coco",
      "Sirva com arroz"
    ],
    prepTime: 35,
    servings: 4
  },
  {
    name: "Frango Teriyaki",
    description: "Frango com molho japonês",
    type: "lunch",
    ingredients: ["frango", "shoyu", "mirin", "açúcar", "gengibre"],
    instructions: ["Grelhe o frango", "Faça o molho teriyaki", "Regue e sirva"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Galeto na Brasa",
    description: "Frango jovem grelhado",
    type: "lunch",
    ingredients: ["galeto", "sal grosso", "alho", "limão"],
    instructions: [
      "Tempere e abra o galeto",
      "Grelhe na brasa",
      "Sirva com farofa"
    ],
    prepTime: 45,
    servings: 2
  },
  {
    name: "Frango Tandoori",
    description: "Frango marinado indiano",
    type: "lunch",
    ingredients: ["frango", "iogurte", "páprica", "gengibre", "cominho"],
    instructions: [
      "Marine no iogurte",
      "Asse em alta temperatura",
      "Sirva com arroz"
    ],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Coxinha da Asa Assada",
    description: "Asinha de frango crocante",
    type: "lunch",
    ingredients: ["coxinha da asa", "mel", "mostarda", "molho de soja", "alho"],
    instructions: [
      "Marine as asinhas",
      "Asse até crocante",
      "Sirva como petisco"
    ],
    prepTime: 50,
    servings: 4
  },
  {
    name: "Peito de Frango Recheado",
    description: "Frango com recheio especial",
    type: "lunch",
    ingredients: ["peito de frango", "espinafre", "cream cheese", "bacon"],
    instructions: ["Abra o peito", "Recheie e enrole", "Asse até dourar"],
    prepTime: 45,
    servings: 4
  },
  {
    name: "Frango ao Leite de Coco",
    description: "Frango cremoso tropical",
    type: "lunch",
    ingredients: ["frango", "leite de coco", "tomate", "pimentão", "coentro"],
    instructions: [
      "Refogue o frango",
      "Adicione leite de coco",
      "Finalize com coentro"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Frango com Molho de Laranja",
    description: "Frango agridoce",
    type: "lunch",
    ingredients: ["frango", "suco de laranja", "mel", "mostarda", "alecrim"],
    instructions: [
      "Grelhe o frango",
      "Faça o molho de laranja",
      "Regue e sirva"
    ],
    prepTime: 35,
    servings: 4
  },
  // PORCO VARIADOS
  {
    name: "Bisteca de Porco",
    description: "Costela de porco frita",
    type: "lunch",
    ingredients: ["bisteca de porco", "limão", "alho", "sal"],
    instructions: [
      "Tempere a bisteca",
      "Frite até dourar",
      "Sirva com arroz e feijão"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Torresmo",
    description: "Barriga de porco frita",
    type: "snack",
    ingredients: ["barriga de porco", "sal grosso", "limão"],
    instructions: ["Corte em cubos", "Cozinhe e frite", "Sirva crocante"],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Leitão à Pururuca",
    description: "Leitão assado com pele crocante",
    type: "lunch",
    ingredients: ["leitão", "sal grosso", "limão", "alho"],
    instructions: [
      "Tempere o leitão",
      "Asse lentamente",
      "Finalize em alta temperatura"
    ],
    prepTime: 300,
    servings: 20
  },
  {
    name: "Joelho de Porco",
    description: "Eisbein alemão",
    type: "lunch",
    ingredients: ["joelho de porco", "cerveja", "chucrute", "mostarda"],
    instructions: [
      "Cozinhe o joelho",
      "Finalize no forno",
      "Sirva com chucrute"
    ],
    prepTime: 180,
    servings: 4
  },
  {
    name: "Costelinha ao Barbecue",
    description: "Costela com molho americano",
    type: "lunch",
    ingredients: ["costelinha de porco", "molho barbecue", "mel", "mostarda"],
    instructions: ["Asse as costelinhas", "Pincele com molho", "Caramelize"],
    prepTime: 90,
    servings: 4
  },
  {
    name: "Feijoada Leve",
    description: "Versão mais leve da feijoada",
    type: "lunch",
    ingredients: ["feijão preto", "carne seca", "linguiça", "couve", "laranja"],
    instructions: [
      "Cozinhe o feijão",
      "Adicione as carnes",
      "Sirva com acompanhamentos"
    ],
    prepTime: 120,
    servings: 8
  },
  {
    name: "Linguiça Assada",
    description: "Linguiça na brasa",
    type: "lunch",
    ingredients: ["linguiça", "cebola", "pimentão", "farofa"],
    instructions: ["Fure a linguiça", "Asse na brasa", "Sirva com farofa"],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Bacon Crocante",
    description: "Fatias de bacon frito",
    type: "lanche",
    ingredients: ["bacon fatiado", "pimenta"],
    instructions: [
      "Frite em fogo baixo",
      "Escorra o excesso de gordura",
      "Sirva crocante"
    ],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Pancetta Assada",
    description: "Barriga curada italiana",
    type: "lunch",
    ingredients: ["pancetta", "alecrim", "alho", "vinho branco"],
    instructions: ["Tempere a pancetta", "Asse lentamente", "Sirva fatiada"],
    prepTime: 120,
    servings: 8
  },
  {
    name: "Papada de Porco",
    description: "Parte suína saborosa",
    type: "lunch",
    ingredients: ["papada de porco", "cerveja", "mel", "mostarda"],
    instructions: ["Cozinhe a papada", "Glazeie com mel", "Finalize no forno"],
    prepTime: 180,
    servings: 6
  },

  // ===== CULINÁRIA ITALIANA =====
  {
    name: "Ossobuco",
    description: "Jarrete de vitela braseado com gremolata",
    type: "lunch",
    ingredients: [
      "jarrete de vitela",
      "vinho branco",
      "caldo de carne",
      "tomate",
      "cenoura",
      "salsão",
      "gremolata"
    ],
    instructions: [
      "Sele o jarrete",
      "Refogar legumes e adicionar vinho",
      "Brasear 2h"
    ],
    prepTime: 140,
    servings: 4
  },
  {
    name: "Saltimbocca",
    description: "Escalope com presunto e sálvia",
    type: "lunch",
    ingredients: [
      "escalope de vitela",
      "presunto de parma",
      "sálvia",
      "vinho branco",
      "manteiga"
    ],
    instructions: [
      "Enrole o presunto com sálvia no escalope",
      "Frite em manteiga",
      "Deglace com vinho"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Arancini",
    description: "Bolinha de arroz frita italiana",
    type: "snack",
    ingredients: [
      "arroz arbóreo",
      "carne moída",
      "ervilha",
      "queijo muçarela",
      "ovo",
      "farinha de rosca"
    ],
    instructions: [
      "Prepare o risoto",
      "Recheie com carne e queijo",
      "Empane e frite"
    ],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Bruschetta ao Tomate",
    description: "Torrada italiana clássica",
    type: "snack",
    ingredients: ["pão italiano", "tomate", "manjericão", "alho", "azeite"],
    instructions: [
      "Toste o pão",
      "Esfregue alho",
      "Cubra com tomate temperado"
    ],
    prepTime: 15,
    servings: 8
  },
  {
    name: "Caprese Salad",
    description: "Tomate, muçarela e manjericão",
    type: "healthy",
    ingredients: [
      "tomate",
      "muçarela de búfala",
      "manjericão",
      "azeite",
      "sal",
      "pimenta"
    ],
    instructions: [
      "Fatie tomate e muçarela",
      "Alterne e decore com manjericão",
      "Regue com azeite"
    ],
    prepTime: 10,
    servings: 4
  },
  {
    name: "Minestrone",
    description: "Sopa italiana de legumes",
    type: "lunch",
    ingredients: [
      "vagem",
      "cenoura",
      "abobrinha",
      "batata",
      "tomate",
      "feijão branco",
      "macarrão"
    ],
    instructions: [
      "Refogue legumes",
      "Adicione feijão e caldo",
      "Finalize com macarrão"
    ],
    prepTime: 50,
    servings: 6
  },
  {
    name: "Frittata de Legumes",
    description: "Omelete italiana assada",
    type: "healthy",
    ingredients: [
      "ovos",
      "abobrinha",
      "pimentão",
      "cebola",
      "queijo parmesão",
      "manjericão"
    ],
    instructions: [
      "Refogue legumes",
      "Adicione ovos batidos",
      "Finalize no forno"
    ],
    prepTime: 30,
    servings: 6
  },

  // ===== CULINÁRIA ASIÁTICA =====
  {
    name: "Pad Thai",
    description: "Macarrão tailandês salteado",
    type: "lunch",
    ingredients: [
      "macarrão de arroz",
      "camarão",
      "broto de feijão",
      "ovo",
      "amendoim",
      "molho de peixe",
      "tamarindo"
    ],
    instructions: [
      "Refogue o camarão",
      "Adicione macarrão e ovos",
      "Finalize com amendoim"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Yakisoba",
    description: "Macarrão salteado japonês",
    type: "lunch",
    ingredients: [
      "macarrão yakisoba",
      "frango",
      "repolho",
      "cenoura",
      "pimentão",
      "molho yakisoba"
    ],
    instructions: [
      "Cozinhe o macarrão",
      "Salteie o frango e legumes",
      "Misture com molho"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Gyoza",
    description: "Pastel japonês",
    type: "snack",
    ingredients: [
      "massa de gyoza",
      "carne de porco moída",
      "repolho",
      "gengibre",
      "molho de soja"
    ],
    instructions: [
      "Prepare o recheio",
      "Dobre as massas",
      "Frite e cozinhe no vapor"
    ],
    prepTime: 45,
    servings: 20
  },
  {
    name: "Ramen",
    description: "Sopa japonesa de macarrão",
    type: "lunch",
    ingredients: [
      "macarrão ramen",
      "caldo dashi",
      "shoyu",
      "ovo cozido",
      "charsiu",
      "nori"
    ],
    instructions: [
      "Prepare o caldo",
      "Cozinhe o macarrão",
      "Monte com complementos"
    ],
    prepTime: 90,
    servings: 4
  },
  {
    name: "Pho Bo",
    description: "Sopa vietnamita de carne",
    type: "lunch",
    ingredients: [
      "macarrão de arroz",
      "carne bovina",
      "caldo de osso",
      "gengibre",
      "anis-estrelado",
      "hortelã"
    ],
    instructions: [
      "Prepare o caldo aromático",
      "Cozinhe o macarrão",
      "Sirva com ervas frescas"
    ],
    prepTime: 180,
    servings: 4
  },
  {
    name: "Bibimbap",
    description: "Bowl coreano colorido",
    type: "healthy",
    ingredients: [
      "arroz japonês",
      "carne bovina",
      "espinafre",
      "abobrinha",
      "cenoura",
      "ovo",
      "gochujang"
    ],
    instructions: [
      "Prepare cada topping separado",
      "Monte o bowl sobre arroz",
      "Misture com pasta de pimenta"
    ],
    prepTime: 50,
    servings: 2
  },
  {
    name: "Kimchi Fried Rice",
    description: "Arroz frito coreano",
    type: "lunch",
    ingredients: [
      "arroz cozido",
      "kimchi",
      "bacon",
      "ovo",
      "óleo de gergelim",
      "cebolinha"
    ],
    instructions: [
      "Frite o bacon",
      "Adicione arroz e kimchi",
      "Finalize com ovo"
    ],
    prepTime: 20,
    servings: 2
  },
  {
    name: "Mapo Tofu",
    description: "Tofu apimentado chinês",
    type: "lunch",
    ingredients: [
      "tofu",
      "carne de porco moída",
      "pasta de pimenta",
      "doubanjiang",
      "pimenta-sichuanesa"
    ],
    instructions: [
      "Frite a carne com pasta",
      "Adicione tofu e caldo",
      "Tempere com pimenta"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Dim Sum de Camarão",
    description: "Bolinho cozido no vapor",
    type: "snack",
    ingredients: [
      "massa de hargow",
      "camarão",
      "cebolinha",
      "óleo de gergelim"
    ],
    instructions: [
      "Recheie as massas",
      "Doble e feche",
      "Cozinhe no vapor 8 minutos"
    ],
    prepTime: 40,
    servings: 15
  },
  {
    name: "Nasi Goreng",
    description: "Arroz frito indonésio",
    type: "lunch",
    ingredients: [
      "arroz cozido",
      "frango",
      "camarão",
      "ovo",
      "kecap manis",
      "pasta de pimenta"
    ],
    instructions: [
      "Frite os ingredientes",
      "Adicione arroz e molho",
      "Decore com ovo frito"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Laksa",
    description: "Curry cremoso de macarrão",
    type: "lunch",
    ingredients: [
      "macarrão de arroz",
      "leite de coco",
      "pasta de laksa",
      "camarão",
      "broto de feijão"
    ],
    instructions: [
      "Prepare a base de curry",
      "Adicione leite de coco",
      "Sirva sobre macarrão"
    ],
    prepTime: 35,
    servings: 4
  },
  {
    name: "Miso Soup",
    description: "Sopa japonesa reconfortante",
    type: "healthy",
    ingredients: ["pasta de missô", "tofu", "wakame", "cebolinha", "dashi"],
    instructions: [
      "Prepare o dashi",
      "Dissolva o missô",
      "Adicione tofu e wakame"
    ],
    prepTime: 15,
    servings: 4
  },
  {
    name: "Onigiri",
    description: "Bolinho de arroz japonês",
    type: "snack",
    ingredients: ["arroz japonês", "atum", "sal", "nori", "gergelim"],
    instructions: ["Tempere o arroz", "Modele em triângulo", "Enrole no nori"],
    prepTime: 30,
    servings: 8
  },
  {
    name: "Tempura",
    description: "Fritos crocantes japoneses",
    type: "snack",
    ingredients: [
      "camarão",
      "abobrinha",
      "cenoura",
      "farinha de tempura",
      "água gelada"
    ],
    instructions: [
      "Prepare a massa gelada",
      "Passe os ingredientes",
      "Frite rapidamente"
    ],
    prepTime: 30,
    servings: 4
  },

  // ===== CULINÁRIA MEXICANA =====
  {
    name: "Tacos de Carnitas",
    description: "Tacos com porco desfiado",
    type: "lunch",
    ingredients: [
      "barriga de porco",
      "tortilha",
      "cebola",
      "coentro",
      "limão",
      "pimenta"
    ],
    instructions: [
      "Cozinhe a carne lentamente",
      "Desfie e frite levemente",
      "Monte os tacos"
    ],
    prepTime: 180,
    servings: 8
  },
  {
    name: "Enchiladas Verdes",
    description: "Tortilhas recheadas com molho verde",
    type: "lunch",
    ingredients: ["tortilha", "frango", "molho verde", "queijo", "creme azedo"],
    instructions: [
      "Recheie as tortilhas",
      "Enrole e cubra com molho",
      "Gratine com queijo"
    ],
    prepTime: 45,
    servings: 4
  },
  {
    name: "Quesadilla de Frango",
    description: "Tortilha grelhada com queijo",
    type: "snack",
    ingredients: [
      "tortilha",
      "frango grelhado",
      "queijo",
      "pimentão",
      "pimenta jalapeño"
    ],
    instructions: [
      "Monte a quesadilla",
      "Grelhe em frigideira",
      "Corte e sirva"
    ],
    prepTime: 20,
    servings: 2
  },
  {
    name: "Tamales",
    description: "Massa de milho no vapor",
    type: "snack",
    ingredients: ["massa de milho", "carne de porco", "mole", "folha de milho"],
    instructions: [
      "Prepare a massa",
      "Recheie e enrole nas folhas",
      "Cozinhe no vapor 1h"
    ],
    prepTime: 120,
    servings: 20
  },
  {
    name: "Pozole",
    description: "Sopa de milho branco mexicana",
    type: "lunch",
    ingredients: [
      "milho branco",
      "carne de porco",
      "pimentão seco",
      "orégano mexicano",
      "repolho"
    ],
    instructions: [
      "Cozinhe a carne",
      "Adicione milho e pimenta",
      "Sirva com guarnições"
    ],
    prepTime: 180,
    servings: 8
  },
  {
    name: "Chiles Rellenos",
    description: "Pimentões recheados",
    type: "lunch",
    ingredients: ["pimentão poblano", "queijo", "ovo", "molho de tomate"],
    instructions: ["Asse os pimentões", "Recheie com queijo", "Empane e frite"],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Mole Negro",
    description: "Molho escuro com chocolate",
    type: "lunch",
    ingredients: [
      "frango",
      "chocolate amargo",
      "pimenta ancho",
      "pimenta mulato",
      "especiarias"
    ],
    instructions: [
      "Prepare a pasta de mole",
      "Cozinhe lentamente",
      "Sirva sobre o frango"
    ],
    prepTime: 180,
    servings: 6
  },
  {
    name: "Sopa de Tortilha",
    description: "Sopa clássica mexicana",
    type: "lunch",
    ingredients: [
      "tortilha",
      "tomate",
      "pimentão",
      "frango",
      "caldo",
      "abacate"
    ],
    instructions: [
      "Frite as tiras de tortilha",
      "Prepare a sopa",
      "Sirva com chips e abacate"
    ],
    prepTime: 35,
    servings: 4
  },

  // ===== CULINÁRIA ÁRABE/MEDITERRÂNEA =====
  {
    name: "Hummus Caseiro",
    description: "Pasta de grão de bico",
    type: "healthy",
    ingredients: [
      "grão de bico",
      "tahine",
      "alho",
      "limão",
      "azeite",
      "paprika"
    ],
    instructions: [
      "Cozinhe o grão de bico",
      "Bata com tahine e limão",
      "Sirva com azeite e paprika"
    ],
    prepTime: 30,
    servings: 8
  },
  {
    name: "Falafel",
    description: "Bolinho de grão de bico frito",
    type: "snack",
    ingredients: [
      "grão de bico seco",
      "salsinha",
      "coentro",
      "cominho",
      "alho",
      "cebola"
    ],
    instructions: [
      "Processe os ingredientes",
      "Modele bolinhos",
      "Frite até dourar"
    ],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Shawarma de Frango",
    description: "Frango marinado no espeto",
    type: "lunch",
    ingredients: [
      "frango",
      "iogurte",
      "cominho",
      "curcuma",
      "pão pita",
      "tzatziki"
    ],
    instructions: [
      "Marine o frango",
      "Asse ou grelhe",
      "Sirva no pão com molho"
    ],
    prepTime: 50,
    servings: 4
  },
  {
    name: "Tzatziki",
    description: "Molho grego de iogurte",
    type: "healthy",
    ingredients: ["iogurte grego", "pepino", "alho", "dill", "limão", "azeite"],
    instructions: [
      "Rale o pepino e escorra",
      "Misture com iogurte",
      "Tempere e sirva gelado"
    ],
    prepTime: 15,
    servings: 8
  },
  {
    name: "Kefta",
    description: "Espeto árabe de carne moída",
    type: "lunch",
    ingredients: [
      "carne moída",
      "cebola",
      "salsinha",
      "cominho",
      "páprica",
      "pimenta-do-reino"
    ],
    instructions: [
      "Misture a carne com temperos",
      "Modele nos espetos",
      "Grelhe na brasa"
    ],
    prepTime: 30,
    servings: 8
  },
  {
    name: "Pastèl de Bacalhau",
    description: "Bolinho de bacalhau português",
    type: "snack",
    ingredients: ["bacalhau", "batata", "ovo", "salsinha", "cebola"],
    instructions: [
      "Dessalgue o bacalhau",
      "Misture com batata",
      "Frite em formato oval"
    ],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Spanakopita",
    description: "Torta grega de espinafre",
    type: "snack",
    ingredients: ["massa filo", "espinafre", "queijo feta", "ovo", "azeite"],
    instructions: [
      "Prepare o recheio",
      "Enrole na massa filo",
      "Asse até crocante"
    ],
    prepTime: 60,
    servings: 12
  },
  {
    name: "Fattoush",
    description: "Salada libanesa com pão crocante",
    type: "healthy",
    ingredients: [
      "pão pita",
      "tomate",
      "pepino",
      "rabanete",
      "alface",
      "sumac",
      "azeite"
    ],
    instructions: ["Toste o pão", "Corte os vegetais", "Misture com sumac"],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Moussaka",
    description: "Lasanha grega de berinjela",
    type: "lunch",
    ingredients: [
      "berinjela",
      "carne moída",
      "molho béchamel",
      "tomate",
      "canela"
    ],
    instructions: [
      "Grelhe berinjelas",
      "Faça a carne temperada",
      "Monte e asse com béchamel"
    ],
    prepTime: 90,
    servings: 8
  },

  // ===== CULINÁRIA INDIANA =====
  {
    name: "Butter Chicken",
    description: "Frango no molho de tomate cremoso",
    type: "lunch",
    ingredients: [
      "frango",
      "molho de tomate",
      "creme de leite",
      "manteiga",
      "garam masala",
      "gengibre"
    ],
    instructions: [
      "Asse o frango tandoori",
      "Prepare o molho amanteigado",
      "Finalize com creme"
    ],
    prepTime: 60,
    servings: 4
  },
  {
    name: "Dal Makhani",
    description: "Lentilha preta cremosa indiana",
    type: "healthy",
    ingredients: [
      "lentilha preta",
      "feijão kidney",
      "tomate",
      "manteiga",
      "creme",
      "garam masala"
    ],
    instructions: [
      "Cozinhe as lentilhas lentamente",
      "Adicione especiarias",
      "Finalize com manteiga e creme"
    ],
    prepTime: 120,
    servings: 6
  },
  {
    name: "Biryani de Frango",
    description: "Arroz basmati aromático",
    type: "lunch",
    ingredients: [
      "arroz basmati",
      "frango",
      "iogurte",
      "açafrão",
      "cebola frita",
      "especiarias"
    ],
    instructions: [
      "Marine o frango",
      "Prepare o arroz",
      "Dum (cozinhe selado)"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Palak Paneer",
    description: "Espinafre com queijo indiano",
    type: "healthy",
    ingredients: [
      "espinafre",
      "paneer",
      "tomate",
      "garam masala",
      "cebola",
      "alho",
      "gengibre"
    ],
    instructions: [
      "Pureifique o espinafre",
      "Frite o paneer",
      "Combine e tempere"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Samosa",
    description: "Pastéis fritos indianos",
    type: "snack",
    ingredients: [
      "massa de samosa",
      "batata",
      "ervilha",
      "cominho",
      "coentro",
      "gengibre"
    ],
    instructions: [
      "Prepare o recheio de batata",
      "Enrole em triângulos",
      "Frite até dourar"
    ],
    prepTime: 60,
    servings: 20
  },
  {
    name: "Naan de Alho",
    description: "Pão indiano com manteiga",
    type: "snack",
    ingredients: ["farinha", "iogurte", "alho", "manteiga", "coentro"],
    instructions: [
      "Prepare a massa",
      "Adicione alho à manteiga",
      "Asse na chapa quente"
    ],
    prepTime: 45,
    servings: 8
  },
  {
    name: "Tikka Masala",
    description: "Molho cremoso de tomate com especiarias",
    type: "lunch",
    ingredients: [
      "frango",
      "tomate",
      "creme",
      "garam masala",
      "cúrcuma",
      "páprica"
    ],
    instructions: [
      "Asse o frango em espetos",
      "Prepare o molho masala",
      "Sirva com arroz"
    ],
    prepTime: 50,
    servings: 4
  },
  {
    name: "Aloo Gobi",
    description: "Batata e couve-flor especiada",
    type: "healthy",
    ingredients: [
      "batata",
      "couve-flor",
      "cúrcuma",
      "cominho",
      "coentro",
      "gengibre"
    ],
    instructions: [
      "Refogue especiarias",
      "Adicione legumes",
      "Cozinhe em fogo baixo"
    ],
    prepTime: 30,
    servings: 4
  },

  // ===== CULINÁRIA FRANCESA =====
  {
    name: "Coq au Vin",
    description: "Frango braseado no vinho",
    type: "lunch",
    ingredients: [
      "frango",
      "vinho tinto",
      "bacon",
      "cogumelos",
      "cebola pérola",
      "caldo de frango"
    ],
    instructions: [
      "Sele o frango",
      "Cozinhe no vinho com legumes",
      "Reduza o molho"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Bouillabaisse",
    description: "Sopa de frutos do mar provençal",
    type: "lunch",
    ingredients: [
      "peixe variado",
      "camarão",
      "mexilhão",
      "tomate",
      "açafrão",
      "erva-doce"
    ],
    instructions: [
      "Prepare a base aromática",
      "Adicione os frutos do mar",
      "Sirva com rouille"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Ratatouille",
    description: "Legumes provençais assados",
    type: "healthy",
    ingredients: [
      "berinjela",
      "abobrinha",
      "tomate",
      "pimentão",
      "cebola",
      "tomilho",
      "alho"
    ],
    instructions: ["Fatie os legumes", "Monte em espiral", "Asse com ervas"],
    prepTime: 60,
    servings: 6
  },
  {
    name: "Quiche de Espinafre",
    description: "Torta salgada francesa",
    type: "snack",
    ingredients: [
      "massa podre",
      "espinafre",
      "queijo gruyère",
      "ovos",
      "creme de leite",
      "noz-moscada"
    ],
    instructions: ["Forre a forma", "Prepare o recheio", "Asse em banho-maria"],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Crêpe Suzette",
    description: "Panqueca flambeada com laranja",
    type: "dessert",
    ingredients: [
      "farinha",
      "ovo",
      "leite",
      "manteiga",
      "suco de laranja",
      "licor grand marnier"
    ],
    instructions: [
      "Prepare os crêpes",
      "Faça o molho de laranja",
      "Flambe e sirva"
    ],
    prepTime: 40,
    servings: 6
  },
  {
    name: "Vichyssoise",
    description: "Sopa fria de alho-poró",
    type: "healthy",
    ingredients: [
      "alho-poró",
      "batata",
      "caldo de frango",
      "creme",
      "cebolinha"
    ],
    instructions: [
      "Cozinhe alho-poró e batata",
      "Bata até cremoso",
      "Resfrie e sirva"
    ],
    prepTime: 40,
    servings: 6
  },
  {
    name: "Tarte Tatin",
    description: "Torta francesa de maçã invertida",
    type: "dessert",
    ingredients: ["maçã", "açúcar", "manteiga", "massa folhada", "canela"],
    instructions: ["Caramelize as maçãs", "Cubra com massa", "Asse e vire"],
    prepTime: 60,
    servings: 8
  },
  {
    name: "Crème Caramel",
    description: "Flan francês aveludado",
    type: "dessert",
    ingredients: ["leite", "ovos", "açúcar", "baunilha"],
    instructions: ["Faça o caramelo", "Prepare o creme", "Asse em banho-maria"],
    prepTime: 60,
    servings: 6
  },

  // ===== HAMBÚRGUERES & SANDUÍCHES =====
  {
    name: "Smash Burger",
    description: "Hambúrguer prensado na chapa",
    type: "snack",
    ingredients: [
      "carne moída 80/20",
      "pão brioche",
      "queijo americano",
      "cebola",
      "picles"
    ],
    instructions: [
      "Prense a carne na chapa quente",
      "Adicione queijo para derreter",
      "Monte com complementos"
    ],
    prepTime: 15,
    servings: 2
  },
  {
    name: "Clube Sanduíche",
    description: "Sanduíche triple-decker",
    type: "snack",
    ingredients: [
      "pão de forma",
      "peito de frango",
      "bacon",
      "tomate",
      "alface",
      "maionese"
    ],
    instructions: ["Torre o pão", "Empilhe camadas", "Corte em triângulos"],
    prepTime: 20,
    servings: 2
  },
  {
    name: "Reuben",
    description: "Sanduíche americano de pastrami",
    type: "snack",
    ingredients: [
      "pão centeio",
      "pastrami",
      "chucrute",
      "queijo suíço",
      "molho russo"
    ],
    instructions: ["Monte o sanduíche", "Grelhe até dourar", "Sirva quente"],
    prepTime: 15,
    servings: 2
  },
  {
    name: "Philly Cheesesteak",
    description: "Sanduíche de bife com queijo",
    type: "snack",
    ingredients: [
      "bife fatiadinho",
      "pão sub",
      "cebola",
      "pimentão",
      "queijo provolone"
    ],
    instructions: [
      "Cozinhe bife com cebola",
      "Adicione queijo para derreter",
      "Sirva no pão"
    ],
    prepTime: 20,
    servings: 2
  },
  {
    name: "POG (Porco na Ogiva Grelhada)",
    description: "Sanduíche artesanal brasileiro",
    type: "snack",
    ingredients: [
      "pão artesanal",
      "barriga de porco",
      "abacaxi grelhado",
      "cream cheese",
      "rúcula"
    ],
    instructions: ["Asse a barriga", "Grelhe o abacaxi", "Monte o sanduíche"],
    prepTime: 45,
    servings: 2
  },

  // ===== LANCHES & PETISCOS =====
  {
    name: "Batata Frita Caseira",
    description: "Batatas crocantes fritas",
    type: "snack",
    ingredients: ["batata", "óleo", "sal", "páprica", "alho em pó"],
    instructions: [
      "Corte em palitos",
      "Frite em óleo quente",
      "Tempere ainda quente"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Onion Rings",
    description: "Anéis de cebola empanados",
    type: "snack",
    ingredients: ["cebola", "farinha", "ovo", "leite", "panko", "sal"],
    instructions: ["Corte em anéis", "Empane com panko", "Frite até dourar"],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Isca de Frango Crocante",
    description: "Tiras de frango empanadas",
    type: "snack",
    ingredients: [
      "peito de frango",
      "farinha temperada",
      "ovo",
      "panko",
      "páprica defumada"
    ],
    instructions: ["Corte em tiras", "Empane com panko", "Frite ou asse"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Spring Roll",
    description: "Rolinho primavera crocante",
    type: "snack",
    ingredients: [
      "massa de spring roll",
      "repolho",
      "cenoura",
      "camarão",
      "brotos de feijão",
      "molho de soja"
    ],
    instructions: [
      "Prepare o recheio",
      "Enrole nas massas",
      "Frite até crocante"
    ],
    prepTime: 40,
    servings: 15
  },
  {
    name: "Ceviche",
    description: "Peixe marinado no limão",
    type: "healthy",
    ingredients: [
      "peixe branco",
      "limão",
      "cebola roxa",
      "coentro",
      "pimenta",
      "milho"
    ],
    instructions: [
      "Corte o peixe em cubos",
      "Marine no suco de limão",
      "Adicione temperos e sirva"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Guacamole Cremoso",
    description: "Pasta de abacate mexicana",
    type: "healthy",
    ingredients: [
      "abacate",
      "tomate",
      "cebola",
      "limão",
      "coentro",
      "pimenta jalapeño"
    ],
    instructions: [
      "Amasse o abacate",
      "Misture os demais ingredientes",
      "Ajuste o sal"
    ],
    prepTime: 10,
    servings: 6
  },

  // ===== PRATOS VEGETARIANOS/VEGANOS =====
  {
    name: "Espaguete ao Pesto de Rúcula",
    description: "Massa com pesto alternativo",
    type: "healthy",
    ingredients: ["espaguete", "rúcula", "parmesão", "nozes", "alho", "azeite"],
    instructions: ["Bata o pesto", "Cozinhe a massa", "Misture e sirva"],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Curry de Lentilha",
    description: "Proteína vegana poderosa",
    type: "healthy",
    ingredients: [
      "lentilha vermelha",
      "leite de coco",
      "tomate",
      "curry",
      "espinafre",
      "gengibre"
    ],
    instructions: [
      "Refogue especiarias",
      "Adicione lentilha e leite de coco",
      "Finalize com espinafre"
    ],
    prepTime: 35,
    servings: 4
  },
  {
    name: "Buddha Bowl",
    description: "Bowl nutritivo e colorido",
    type: "healthy",
    ingredients: [
      "grão de bico assado",
      "quinoa",
      "abacate",
      "beterraba",
      "cenoura",
      "tahine"
    ],
    instructions: [
      "Prepare cada componente",
      "Monte no bowl",
      "Regue com tahine"
    ],
    prepTime: 40,
    servings: 2
  },
  {
    name: "Hambúrguer de Grão de Bico",
    description: "Burger vegetariano proteico",
    type: "snack",
    ingredients: [
      "grão de bico",
      "cebola",
      "alho",
      "cominho",
      "farinha de grão de bico",
      "salsinha"
    ],
    instructions: [
      "Processe os ingredientes",
      "Molde os hambúrgueres",
      "Grelhe ou asse"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Shakshuka Vegana",
    description: "Tofu no molho de tomate",
    type: "healthy",
    ingredients: [
      "tofu firme",
      "tomate",
      "pimentão",
      "cebola",
      "cominho",
      "páprica defumada"
    ],
    instructions: [
      "Prepare o molho",
      "Adicione cubos de tofu",
      "Termine no forno"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Berinjela à Parmegiana Vegana",
    description: "Clássico sem queijo",
    type: "healthy",
    ingredients: [
      "berinjela",
      "molho de tomate",
      "queijo vegano",
      "farinha de rosca"
    ],
    instructions: ["Empane a berinjela", "Asse levemente", "Monte e gratine"],
    prepTime: 50,
    servings: 4
  },
  {
    name: "Wrap de Falafel",
    description: "Sanduíche árabe vegetariano",
    type: "snack",
    ingredients: [
      "pão pita",
      "falafel",
      "alface",
      "tomate",
      "tahine",
      "pepino em conserva"
    ],
    instructions: ["Prepare o falafel", "Abra o pita", "Recheie e sirva"],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Tofu Grelhado com Gergelim",
    description: "Proteína vegana saborosa",
    type: "healthy",
    ingredients: [
      "tofu firme",
      "molho de soja",
      "gergelim",
      "óleo de gergelim",
      "gengibre"
    ],
    instructions: [
      "Marine o tofu",
      "Grelhe em frigideira antiaderente",
      "Polvilhe gergelim"
    ],
    prepTime: 25,
    servings: 2
  },

  // ===== CAFÉS DA MANHÃ EXTRAS =====
  {
    name: "Acai Bowl Premium",
    description: "Bowl de açaí com superalimentos",
    type: "healthy",
    ingredients: [
      "polpa de açaí",
      "leite de amêndoa",
      "granola",
      "chia",
      "banana",
      "morango",
      "mirtilos"
    ],
    instructions: [
      "Bata o açaí com leite",
      "Despeje no bowl",
      "Decore com toppings"
    ],
    prepTime: 10,
    servings: 1
  },
  {
    name: "Egg Muffin Proteico",
    description: "Muffins de ovo assados",
    type: "lanche",
    ingredients: ["ovo", "queijo", "bacon", "pimentão", "espinafre"],
    instructions: [
      "Misture os ingredientes",
      "Coloque nas forminhas",
      "Asse 20 minutos"
    ],
    prepTime: 30,
    servings: 6
  },
  {
    name: "Bircher Muesli",
    description: "Aveia suíça com frutas",
    type: "healthy",
    ingredients: ["aveia", "leite", "iogurte", "maçã", "castanhas", "mel"],
    instructions: [
      "Misture aveia com leite",
      "Deixe 8h na geladeira",
      "Adicione frutas frescas"
    ],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Tortilha Espanhola",
    description: "Omelete española de batata",
    type: "lanche",
    ingredients: ["batata", "ovos", "cebola", "azeite", "sal"],
    instructions: [
      "Cozinhe batata no azeite",
      "Misture com ovos",
      "Vire e termine de cozinhar"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Dutch Baby Pancake",
    description: "Panqueca assada no forno",
    type: "lanche",
    ingredients: [
      "ovos",
      "farinha",
      "leite",
      "manteiga",
      "açúcar de confeiteiro"
    ],
    instructions: [
      "Bata os ingredientes",
      "Asse em frigideira de ferro",
      "Polvilhe açúcar"
    ],
    prepTime: 25,
    servings: 4
  },
  {
    name: "Banana Nice Cream",
    description: "Sorvete vegano de banana",
    type: "dessert",
    ingredients: ["banana congelada", "leite de amêndoa", "pasta de amendoim"],
    instructions: [
      "Processe a banana congelada",
      "Adicione os demais",
      "Sirva imediatamente"
    ],
    prepTime: 10,
    servings: 2
  },

  // ===== SOBREMESAS INTERNACIONAIS =====
  {
    name: "Panna Cotta",
    description: "Creme italiano gelificado",
    type: "dessert",
    ingredients: [
      "creme de leite",
      "gelatina",
      "açúcar",
      "baunilha",
      "calda de frutas vermelhas"
    ],
    instructions: [
      "Dissolva a gelatina no creme",
      "Coloque em coppas",
      "Gelei e sirva com calda"
    ],
    prepTime: 30,
    servings: 6
  },
  {
    name: "Mochi",
    description: "Bolo de arroz japonês",
    type: "dessert",
    ingredients: [
      "farinha de arroz glutinoso",
      "açúcar",
      "água",
      "recheio de anko"
    ],
    instructions: [
      "Misture ingredientes",
      "Cozinhe no micro-ondas",
      "Molde com o recheio"
    ],
    prepTime: 30,
    servings: 12
  },
  {
    name: "Baklava",
    description: "Doce turco com mel e nozes",
    type: "dessert",
    ingredients: ["massa filo", "nozes", "mel", "manteiga", "água de rosas"],
    instructions: [
      "Monte camadas de filo e nozes",
      "Asse até dourar",
      "Regue com calda de mel"
    ],
    prepTime: 90,
    servings: 24
  },
  {
    name: "Soufflé de Chocolate",
    description: "Bolo aerado de chocolate",
    type: "dessert",
    ingredients: ["chocolate amargo", "manteiga", "ovo", "açúcar", "farinha"],
    instructions: [
      "Prepare a base",
      "Bata as claras em neve",
      "Asse imediatamente"
    ],
    prepTime: 45,
    servings: 4
  },
  {
    name: "Pavlova",
    description: "Merengue com frutas tropicais",
    type: "dessert",
    ingredients: [
      "claras",
      "açúcar",
      "vinagre",
      "maizena",
      "chantilly",
      "frutas da estação"
    ],
    instructions: [
      "Bata o merengue",
      "Asse em forno baixo",
      "Decore com chantilly e frutas"
    ],
    prepTime: 120,
    servings: 8
  },
  {
    name: "Macarons",
    description: "Biscoitos franceses coloridos",
    type: "dessert",
    ingredients: [
      "farinha de amêndoa",
      "claras envelhecidas",
      "açúcar de confeiteiro",
      "ganache"
    ],
    instructions: [
      "Prepare o merengue italiano",
      "Macaronage até fluir como lava",
      "Recheie após assar"
    ],
    prepTime: 120,
    servings: 24
  },
  {
    name: "Éclair de Chocolate",
    description: "Bomba recheada",
    type: "dessert",
    ingredients: [
      "massa choux",
      "creme de confeiteiro",
      "ganache de chocolate"
    ],
    instructions: [
      "Asse a massa choux",
      "Recheie com creme",
      "Cubra com ganache"
    ],
    prepTime: 90,
    servings: 12
  },
  {
    name: "Cannoli Siciliano",
    description: "Tubo crocante com ricota",
    type: "dessert",
    ingredients: [
      "massa de cannoli",
      "ricota",
      "açúcar de confeiteiro",
      "frutas cristalizadas",
      "pistache"
    ],
    instructions: [
      "Frite os tubos",
      "Misture o recheio",
      "Recheie na hora de servir"
    ],
    prepTime: 60,
    servings: 12
  },
  {
    name: "Key Lime Pie",
    description: "Torta americana de limão",
    type: "dessert",
    ingredients: [
      "bolacha graham",
      "manteiga",
      "leite condensado",
      "suco de limão tahiti",
      "gemas"
    ],
    instructions: [
      "Prepare a base de bolacha",
      "Bata o recheio",
      "Asse e resfrie"
    ],
    prepTime: 45,
    servings: 10
  },
  {
    name: "Sticky Toffee Pudding",
    description: "Bolo inglês com toffee",
    type: "dessert",
    ingredients: ["tâmaras", "farinha", "ovos", "manteiga", "molho toffee"],
    instructions: [
      "Prepare a massa com tâmaras",
      "Asse até cozido",
      "Sirva com molho quente"
    ],
    prepTime: 60,
    servings: 8
  },

  // ===== CHURRASCO E GRELHADOS =====
  {
    name: "Espeto de Carne com Legumes",
    description: "Espeto misto colorido",
    type: "lunch",
    ingredients: [
      "carne em cubos",
      "abobrinha",
      "pimentão",
      "tomate cereja",
      "cebola"
    ],
    instructions: [
      "Monte nos espetos alternando",
      "Marine e grelhe",
      "Sirva com farofa"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Frango com Alho e Ervas",
    description: "Frango defumado aromático",
    type: "lunch",
    ingredients: [
      "frango inteiro",
      "alho",
      "alecrim",
      "tomilho",
      "manteiga",
      "limão"
    ],
    instructions: [
      "Tempere sob a pele",
      "Grelhe indiretamente",
      "Descanse antes de cortar"
    ],
    prepTime: 90,
    servings: 6
  },
  {
    name: "Costela de Boi ao Forno de Sal",
    description: "Técnica tradicional do pampa",
    type: "lunch",
    ingredients: ["costela de boi", "sal grosso"],
    instructions: [
      "Cobre a costela com sal grosso",
      "Asse por 4-6 horas",
      "Retire o sal e sirva"
    ],
    prepTime: 360,
    servings: 10
  },
  {
    name: "Peito de Frango Defumado",
    description: "Frango na fumaça de madeira",
    type: "lunch",
    ingredients: ["peito de frango", "sal", "páprica defumada", "alho", "mel"],
    instructions: [
      "Prepare a cura seca",
      "Defume a 120°C por 2h",
      "Deixe descansar"
    ],
    prepTime: 150,
    servings: 4
  },
  {
    name: "Pulled Pork Brasileiro",
    description: "Barriga de porco desfiada",
    type: "lunch",
    ingredients: [
      "barriga de porco",
      "molho barbecue",
      "mel",
      "mostarda",
      "vinagre de maçã"
    ],
    instructions: [
      "Asse lentamente 6-8h",
      "Desfie a carne",
      "Misture com molho"
    ],
    prepTime: 480,
    servings: 10
  },
  {
    name: "Brisket",
    description: "Peito bovino americano",
    type: "lunch",
    ingredients: [
      "peito bovino",
      "sal",
      "pimenta-do-reino",
      "alho em pó",
      "cebola em pó"
    ],
    instructions: [
      "Tempere na véspera",
      "Defume 12h a baixa temperatura",
      "Descanse 1h"
    ],
    prepTime: 780,
    servings: 12
  },

  // ===== PIZZAS E PÃES =====
  {
    name: "Pizza Napoletana",
    description: "Pizza autêntica italiana",
    type: "snack",
    ingredients: [
      "farinha 00",
      "água",
      "sal",
      "fermento fresco",
      "tomate San Marzano",
      "muçarela de búfala",
      "manjericão"
    ],
    instructions: ["Fermente 24-72h", "Abra na mão", "Asse a 450°C"],
    prepTime: 1500,
    servings: 4
  },
  {
    name: "Pizza de Rucula e Parma",
    description: "Pizza com presunto cru",
    type: "snack",
    ingredients: [
      "massa de pizza",
      "molho branco",
      "muçarela",
      "presunto de parma",
      "rúcula",
      "parmesão"
    ],
    instructions: [
      "Prepare a pizza base",
      "Asse até dourar",
      "Finalize com parma e rúcula"
    ],
    prepTime: 45,
    servings: 4
  },
  {
    name: "Focaccia de Alecrim",
    description: "Pão achatado aromático",
    type: "snack",
    ingredients: [
      "farinha",
      "azeite",
      "sal grosso",
      "alecrim",
      "agua",
      "fermento"
    ],
    instructions: [
      "Prepare a massa rica em azeite",
      "Deixe fermentar",
      "Pressione e asse"
    ],
    prepTime: 120,
    servings: 8
  },
  {
    name: "Ciabatta",
    description: "Pão italiano com alvéolos",
    type: "snack",
    ingredients: ["farinha italiana", "água", "sal", "fermento", "azeite"],
    instructions: [
      "Prepare a ciabatta alta hidratação",
      "Fermente lentamente",
      "Asse com vapor"
    ],
    prepTime: 1440,
    servings: 2
  },
  {
    name: "Bagel com Cream Cheese",
    description: "Pão americano com pasta",
    type: "lanche",
    ingredients: [
      "bagel",
      "cream cheese",
      "salmão defumado",
      "alcaparra",
      "cebola roxa"
    ],
    instructions: [
      "Toste o bagel",
      "Passe o cream cheese",
      "Monte com os complementos"
    ],
    prepTime: 10,
    servings: 2
  },
  {
    name: "Bolo de Milho Caipira",
    description: "Bolo úmido de milho verde",
    type: "lanche",
    ingredients: [
      "milho verde",
      "ovos",
      "leite",
      "óleo",
      "açúcar",
      "fubá",
      "fermento"
    ],
    instructions: [
      "Bata tudo no liquidificador",
      "Asse em forno médio",
      "Sirva com café"
    ],
    prepTime: 50,
    servings: 10
  },

  // ===== BRASILEIRA REGIONAL EXTRA =====
  {
    name: "Pirão de Peixe",
    description: "Caldo espessado com farinha",
    type: "lunch",
    ingredients: ["caldo de peixe", "farinha de mandioca", "coentro", "sal"],
    instructions: [
      "Ferva o caldo",
      "Adicione a farinha mexendo",
      "Ajuste a consistência"
    ],
    prepTime: 20,
    servings: 4
  },
  {
    name: "Farofa de Ovos e Bacon",
    description: "Farofa rica para churrasco",
    type: "snack",
    ingredients: [
      "farinha de mandioca",
      "bacon",
      "ovo",
      "salsinha",
      "manteiga",
      "cebola"
    ],
    instructions: [
      "Frite o bacon",
      "Adicione ovos mexidos",
      "Misture a farinha"
    ],
    prepTime: 20,
    servings: 8
  },
  {
    name: "Vinagrete Brasileiro",
    description: "Molho fresco para churrasco",
    type: "healthy",
    ingredients: [
      "tomate",
      "cebola",
      "pimentão",
      "salsinha",
      "limão",
      "azeite",
      "vinagre"
    ],
    instructions: [
      "Pique tudo em cubinhos",
      "Tempere com limão e vinagre",
      "Deixe descansar"
    ],
    prepTime: 10,
    servings: 8
  },
  {
    name: "Broa de Fubá",
    description: "Pão de milho mineiro",
    type: "lanche",
    ingredients: [
      "fubá",
      "farinha de trigo",
      "ovos",
      "açúcar",
      "fermento",
      "erva-doce"
    ],
    instructions: [
      "Misture ingredientes",
      "Asse em forminhas",
      "Sirva com manteiga"
    ],
    prepTime: 45,
    servings: 12
  },
  {
    name: "Inhame Cozido com Manteiga",
    description: "Tubérculo nutritivo",
    type: "healthy",
    ingredients: ["inhame", "manteiga", "sal", "cebolinha"],
    instructions: [
      "Cozinhe o inhame",
      "Escorra e sirva com manteiga",
      "Polvilhe cebolinha"
    ],
    prepTime: 30,
    servings: 4
  },
  {
    name: "Abóbora Caramelizada",
    description: "Acompanhamento adocicado",
    type: "healthy",
    ingredients: ["abóbora kabotiá", "azeite", "mel", "sal", "noz-moscada"],
    instructions: [
      "Corte em cubos",
      "Tempere com mel e azeite",
      "Asse até caramelizar"
    ],
    prepTime: 40,
    servings: 4
  },
  {
    name: "Mandioca Frita Crocante",
    description: "Aipim frito dourado",
    type: "snack",
    ingredients: ["mandioca cozida", "óleo", "sal", "alho"],
    instructions: [
      "Cozinhe a mandioca",
      "Deixe esfriar e corte",
      "Frite em óleo quente"
    ],
    prepTime: 45,
    servings: 4
  },
  {
    name: "Pamonha Doce",
    description: "Pamonha de milho no palha",
    type: "dessert",
    ingredients: [
      "milho verde",
      "leite de coco",
      "açúcar",
      "manteiga",
      "palha de milho"
    ],
    instructions: [
      "Rale o milho",
      "Tempere e enrole nas palhas",
      "Cozinhe na água"
    ],
    prepTime: 90,
    servings: 20
  },
  {
    name: "Bolo Junino de Amendoim",
    description: "Bolo seco e delicioso de festa",
    type: "dessert",
    ingredients: [
      "amendoim torrado",
      "farinha",
      "ovos",
      "açúcar",
      "óleo",
      "leite"
    ],
    instructions: [
      "Bata os ingredientes",
      "Asse em forno médio",
      "Polvilhe açúcar"
    ],
    prepTime: 50,
    servings: 12
  },
  {
    name: "Caldo de Mandioca com Carne",
    description: "Sopa espessa e encorpada",
    type: "lunch",
    ingredients: ["mandioca", "carne bovina", "cebola", "alho", "coentro"],
    instructions: [
      "Cozinhe a carne",
      "Adicione a mandioca em cubos",
      "Bata parcialmente"
    ],
    prepTime: 60,
    servings: 6
  }
];

// Função para gerar ID único
const generateId = () => Math.random().toString(36).substring(2, 9);

// Mapeamento de palavras-chave → photo ID do Unsplash (formato WebP automático)
const B = "https://images.unsplash.com/";
const S = "?auto=format&fm=webp&fit=crop&q=80&w=400&h=300";
const IMGS: { test: (n: string) => boolean; url: string }[] = [
  {
    test: (n) =>
      n.includes("brigadeiro") ||
      (n.includes("chocolate") && !n.includes("bolo")),
    url: `${B}photo-1571115177098-24ec42ed204d${S}`
  },
  {
    test: (n) => n.includes("bolo") || n.includes("cake"),
    url: `${B}photo-1578985545062-69928b1d9587${S}`
  },
  {
    test: (n) => n.includes("pudim") || n.includes("caramel"),
    url: `${B}photo-1551024506-0bccd828d307${S}`
  },
  {
    test: (n) =>
      n.includes("sorvete") || n.includes("gelato") || n.includes("ice cream"),
    url: `${B}photo-1567563297580-db70965c6bc1${S}`
  },
  {
    test: (n) =>
      n.includes("sushi") || n.includes("temaki") || n.includes("hot roll"),
    url: `${B}photo-1579871494447-9811cf80d66c${S}`
  },
  {
    test: (n) => n.includes("pizza"),
    url: `${B}photo-1604382354936-07c5d9983bd3${S}`
  },
  {
    test: (n) =>
      n.includes("hambúrguer") ||
      n.includes("hamburguer") ||
      n.includes("burger"),
    url: `${B}photo-1568901346375-23c9450c58cd${S}`
  },
  {
    test: (n) => n.includes("waffle"),
    url: `${B}photo-1562376552-0d160a2f238d${S}`
  },
  {
    test: (n) => n.includes("panqueca") || n.includes("pancake"),
    url: `${B}photo-1506084868230-bb9d95c24759${S}`
  },
  {
    test: (n) => n.includes("tapioca"),
    url: `${B}photo-1565299585323-38d6b0865b47${S}`
  },
  {
    test: (n) => n.includes("açaí") || n.includes("acai"),
    url: `${B}photo-1493770348161-369560ae357d${S}`
  },
  {
    test: (n) => n.includes("smoothie") || n.includes("vitamina"),
    url: `${B}photo-1572490122747-3968b75cc699${S}`
  },
  {
    test: (n) => n.includes("feijoada"),
    url: `${B}photo-1603073163308-9654c3fb70b5${S}`
  },
  {
    test: (n) => n.includes("feijão") || n.includes("feijao"),
    url: `${B}photo-1603073163308-9654c3fb70b5${S}`
  },
  {
    test: (n) => n.includes("arroz"),
    url: `${B}photo-1516684732162-798a0062be99${S}`
  },
  {
    test: (n) =>
      n.includes("camarão") || n.includes("camarao") || n.includes("shrimp"),
    url: `${B}photo-1565299966753-fffec07b4e69${S}`
  },
  {
    test: (n) =>
      n.includes("peixe") ||
      n.includes("bacalhau") ||
      n.includes("salmão") ||
      n.includes("tilápia") ||
      n.includes("fish"),
    url: `${B}photo-1559181567-c3190100191e${S}`
  },
  {
    test: (n) =>
      n.includes("frango") || n.includes("chicken") || n.includes("galinha"),
    url: `${B}photo-1598103442097-8b74394b95c6${S}`
  },
  {
    test: (n) =>
      n.includes("lasanha") ||
      n.includes("macarrão") ||
      n.includes("macarrao") ||
      n.includes("pasta") ||
      n.includes("espaguete") ||
      n.includes("penne") ||
      n.includes("fetuccine") ||
      n.includes("fettuccine") ||
      n.includes("nhoque") ||
      n.includes("carbonara") ||
      n.includes("bolonhesa"),
    url: `${B}photo-1563379091339-0efb174b75da${S}`
  },
  {
    test: (n) => n.includes("risoto") || n.includes("risotto"),
    url: `${B}photo-1563379091339-0efb174b75da${S}`
  },
  {
    test: (n) => n.includes("salada"),
    url: `${B}photo-1512621776951-a57141f2eefd${S}`
  },
  {
    test: (n) =>
      n.includes("sopa") ||
      n.includes("caldo") ||
      n.includes("canja") ||
      n.includes("cream"),
    url: `${B}photo-1547592166-23ac45744acd${S}`
  },
  {
    test: (n) =>
      n.includes("marmita") || n.includes("bowl") || n.includes("poke"),
    url: `${B}photo-1540189549336-e6e99c3679fe${S}`
  },
  {
    test: (n) =>
      n.includes("wrap") || n.includes("sanduíche") || n.includes("sanduiche"),
    url: `${B}photo-1540914124281-342587941389${S}`
  },
  {
    test: (n) =>
      n.includes("picanha") ||
      n.includes("bife") ||
      n.includes("steak") ||
      n.includes("alcatra") ||
      n.includes("filé") ||
      n.includes("file") ||
      n.includes("contrafilé"),
    url: `${B}photo-1546964124-0cce460cfc4a${S}`
  },
  {
    test: (n) =>
      n.includes("porco") ||
      n.includes("lombo") ||
      n.includes("costela") ||
      n.includes("linguiça") ||
      n.includes("linguica") ||
      n.includes("pernil"),
    url: `${B}photo-1432139555190-58524dae6a55${S}`
  },
  {
    test: (n) => n.includes("curry"),
    url: `${B}photo-1604329760661-e71dc83f8f26${S}`
  },
  {
    test: (n) =>
      n.includes("pão") ||
      n.includes("pao") ||
      n.includes("bread") ||
      n.includes("esfiha") ||
      n.includes("quibe"),
    url: `${B}photo-1586190848861-99aa4a171e90${S}`
  },
  {
    test: (n) => n.includes("ovo") || n.includes("omelete"),
    url: `${B}photo-1525351484163-7529414344d8${S}`
  }
];

function getRecipeImage(name: string, type: string): string {
  const n = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  for (const { test, url } of IMGS) {
    if (test(n)) return url;
  }
  // Fallback por tipo
  if (type === "dessert" || type === "sobremesa" || type === "doce")
    return `${B}photo-1565958011703-44f9829ba187${S}`;
  if (type === "healthy") return `${B}photo-1512621776951-a57141f2eefd${S}`;
  if (type === "meal-prep") return `${B}photo-1540189549336-e6e99c3679fe${S}`;
  if (type === "snack" || type === "lanche")
    return `${B}photo-1586190848861-99aa4a171e90${S}`;
  return `${B}photo-1546069901-ba9599a7e63c${S}`;
}

// Combina todas as receitas, deduplica por nome e adiciona IDs, usesExpiringItems e imageUrl
export const allRecipes: Recipe[] = (() => {
  const seen = new Set<string>();
  return [
    ...brazilianRecipes,
    ...additionalRecipes,
    ...receitasMassas,
    ...receitasCarnes,
    ...receitasAves,
    ...receitasFrutosMar,
    ...receitasSopas,
    ...receitasSaladas,
    ...receitasVegetariano,
    ...receitasRisotos,
    ...receitasGrelhados,
    ...receitasDoces,
    ...receitasBolos,
    ...receitasPaes,
    ...receitasCafeDaManha,
    ...receitasFitness,
    ...receitasLanches,
    ...receitasCozinhaAsiatica,
    ...receitasMexicana,
    ...receitasVegano,
    ...receitasDocesExtra,
    ...receitasCafeManha2,
    ...receitasBebidas,
    ...receitasFrangoEspecial,
    ...receitasPeixes,
    ...receitasMassasExtra,
    ...receitasChurrasco
  ]
    .filter((recipe) => {
      const key = recipe.name.toLowerCase().trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((recipe) => ({
      ...recipe,
      id: generateId(),
      instructions: (recipe as any).instructions?.length
        ? (recipe as any).instructions
        : ((recipe as any).steps ?? []),
      usesExpiringItems: false,
      imageUrl: undefined
    }));
})();

// Exporta por categoria para facilitar filtros
export const recipesByType = {
  lunch: allRecipes.filter((r) => r.type === "lunch"),
  lanche: allRecipes.filter((r) => r.type === "lanche"),
  snack: allRecipes.filter((r) => r.type === "snack"),
  dessert: allRecipes.filter((r) => r.type === "dessert")
};

// Exporta por categoria culinária
export const recipesByCategory = allRecipes.reduce<Record<string, Recipe[]>>(
  (acc, recipe) => {
    const cat = recipe.category || "Outras";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(recipe);
    return acc;
  },
  {}
);

// Lista de todas as categorias disponíveis
export const availableCategories = Object.keys(recipesByCategory).sort();

// Função para buscar receitas por ingredientes
export function findRecipesByIngredients(
  availableIngredients: string[]
): Recipe[] {
  const normalizedIngredients = availableIngredients.map((i) =>
    i.toLowerCase().trim()
  );

  return allRecipes
    .map((recipe) => {
      const matchingIngredients = recipe.ingredients.filter((ingredient) =>
        normalizedIngredients.some(
          (avail) =>
            ingredient.toLowerCase().includes(avail) ||
            avail.includes(ingredient.toLowerCase())
        )
      );
      return {
        ...recipe,
        matchScore: matchingIngredients.length / recipe.ingredients.length,
        matchingCount: matchingIngredients.length
      };
    })
    .filter((r) => r.matchScore > 0.3)
    .sort((a, b) => b.matchScore - a.matchScore);
}

// Função para buscar receitas que usam itens próximos do vencimento
export function findRecipesForExpiringItems(
  expiringItemNames: string[]
): Recipe[] {
  const normalizedItems = expiringItemNames.map((i) => i.toLowerCase().trim());

  return allRecipes
    .filter((recipe) =>
      recipe.ingredients.some((ingredient) =>
        normalizedItems.some(
          (item) =>
            ingredient.toLowerCase().includes(item) ||
            item.includes(ingredient.toLowerCase())
        )
      )
    )
    .map((recipe) => ({ ...recipe, usesExpiringItems: true }));
}

// Estatísticas
export const recipeStats = {
  total: allRecipes.length,
  byType: {
    lunch: recipesByType.lunch.length,
    lanche: recipesByType.lanche.length,
    snack: recipesByType.snack.length,
    dessert: recipesByType.dessert.length
  }
};

export default allRecipes;
