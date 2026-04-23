class Elf {
  #secretName;

  constructor({ name, age, realm, weaponSkill }) {
    this.name = name;
    this.age = age;
    this.realm = realm;
    this.weaponSkill = weaponSkill;
    this.#secretName = name + " из древних";
    this.health = 100;
    this.isAlive = true;
    this.wisdom = Math.floor(age / 100);
    this.languages = ["Quenya", "Sindarin"];
  }

  getSecretName() {
    return this.#secretName;
  }

  learnLanguage(language) {
    this.languages.push(language);
    this.wisdom = this.wisdom + 1;
    console.log(this.name + " выучил язык: " + language + ". Мудрость: " + this.wisdom);
  }

  ageThousandYears() {
    this.age = this.age + 1000;
    this.wisdom = this.wisdom + 10;
    console.log(this.name + " прожил ещё 1000 лет. Возраст: " + this.age + ", мудрость: " + this.wisdom);
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    if (this.health === 0) {
      this.isAlive = false;
      console.log(this.name + " пал в бою...");
    } else {
      console.log(this.name + " получил урон. Здоровье: " + this.health);
    }
  }

  heal(amount) {
    if (!this.isAlive) {
      console.log(this.name + " уже не спасти...");
      return;
    }
    this.health = Math.min(100, this.health + amount);
    console.log(this.name + " исцелён. Здоровье: " + this.health);
  }

  useSpecialAbility() {
    console.log(this.name + " использует способность...");
  }

  getInfo() {
    console.log(
      this.name +
      " Возраст: " + this.age +
      " Королевство: " + this.realm +
      " Здоровье: " + this.health +
      " Мудрость: " + this.wisdom +
      " Владение оружием: " + this.weaponSkill +
      " Языки: " + this.languages.join(", ")
    );
  }
}

class WoodElf extends Elf {
  constructor({ name, age, realm, weaponSkill, forestName }) {
    super({ name, age, realm, weaponSkill });
    this.forestName = forestName;
    this.arrowsCount = 50;
    this.animalsSpoken = [];
    this.stealthLevel = 80;
  }

  shootArrow(target) {
    if (this.arrowsCount === 0) {
      console.log(this.name + ": стрелы закончились!");
      return;
    }
    this.arrowsCount = this.arrowsCount - 1;
    console.log(this.name + " выпустил стрелу в " + target + ". Осталось стрел: " + this.arrowsCount);
  }

  talkToAnimal(animal) {
    this.animalsSpoken.push(animal);
    this.wisdom = this.wisdom + 2;
    console.log(this.name + " поговорил с " + animal + ". Мудрость: " + this.wisdom);
  }

  hideInForest() {
    this.stealthLevel = Math.min(100, this.stealthLevel + 10);
    console.log(this.name + " слился с лесом. Скрытность: " + this.stealthLevel);
  }

  useSpecialAbility() {
    console.log(
      this.name + " активирует лесное зрение — видит врагов" +
      " за 1км в лесу " + this.forestName + "!"
    );
  }
}

class HighElf extends Elf {
  constructor({ name, age, realm, weaponSkill, ringOfPower }) {
    super({ name, age, realm, weaponSkill });
    this.ringOfPower = ringOfPower;
    this.spells = [];
    this.mana = 100;
    this.hasSailedToValinor = false;
  }

  learnSpell(spell, manaCost) {
    this.spells.push({ name: spell, cost: manaCost });
    console.log(this.name + " выучил заклинание: " + spell + ". Всего: " + this.spells.length);
  }

  castSpell(spellName) {
    const spell = this.spells.find(function(sp) {
      return sp.name === spellName;
    });
    if (!spell) {
      console.log(this.name + ": заклинание не найдено");
      return;
    }
    if (this.mana < spell.cost) {
      console.log(this.name + ": не хватает маны!");
      return;
    }
    this.mana = this.mana - spell.cost;
    console.log(this.name + " применил " + spellName + "! Мана: " + this.mana);
  }

  sailToValinor() {
    this.hasSailedToValinor = true;
    this.health = 100;
    this.mana = 100;
    this.wisdom = this.wisdom + 50;
    console.log(this.name + " отплыл в Валинор... Мудрость: " + this.wisdom);
  }

  useSpecialAbility() {
    if (this.ringOfPower) {
      console.log(this.name + " использует " + this.ringOfPower + "! Враги остановлены.");
    } else {
      console.log(this.name + " призывает свет Эарендила — враги бегут!");
    }
  }
}

class DarkElf extends Elf {
  constructor({ name, age, realm, weaponSkill, shadowPower }) {
    super({ name, age, realm, weaponSkill });
    this.shadowPower = shadowPower;
    this.poisonedWeapons = [];
    this.souls = 0;
    this.isInShadowForm = false;
  }

  poisonWeapon(weaponName, poison) {
    this.poisonedWeapons.push({ weapon: weaponName, poison: poison });
    console.log(this.name + " отравил " + weaponName + " ядом: " + poison);
  }

  absorbSoul() {
    this.souls = this.souls + 1;
    this.shadowPower = this.shadowPower + 5;
    this.health = Math.min(100, this.health + 15);
    console.log(
      this.name + " поглотил душу. Душ: " + this.souls +
      " Сила тьмы: " + this.shadowPower +
      " Здоровье: " + this.health
    );
  }

  toggleShadowForm() {
    this.isInShadowForm = !this.isInShadowForm;
    if (this.isInShadowForm) {
      this.shadowPower = this.shadowPower + 20;
      console.log(this.name + " вошёл в форму тени! Сила тьмы: " + this.shadowPower);
    } else {
      console.log(this.name + " вернулся в обычную форму");
    }
  }

  useSpecialAbility() {
    console.log(
      this.name + " призывает тьму Мордора — сила тьмы " +
      this.shadowPower + "! Небо темнеет, враги слепнут."
    );
  }
}

const legolas = new WoodElf({
  name: "Леголас",
  age: 2931,
  realm: "Лихолесье",
  weaponSkill: 99,
  forestName: "Лихольсье",
});

const galadriel = new HighElf({
  name: "Галадриэль",
  age: 8372,
  realm: "Лотлориэн",
  weaponSkill: 85,
  ringOfPower: "Нэнья",
});

const celebrimbor = new HighElf({
  name: "Келебримбор",
  age: 6500,
  realm: "Эрегион",
  weaponSkill: 70,
  ringOfPower: null,
});

const maeglin = new DarkElf({
  name: "Маэглин",
  age: 3200,
  realm: "Гондолин",
  weaponSkill: 88,
  shadowPower: 40,
});



console.log("Леголас");
legolas.getInfo();
legolas.useSpecialAbility();
legolas.shootArrow("орк");
legolas.talkToAnimal("орёл");
legolas.hideInForest();

console.log("Галадриэль");
galadriel.getInfo();
galadriel.useSpecialAbility();
galadriel.learnSpell("Свет Амана", 20);
galadriel.learnSpell("Зеркало Галадриэль", 40);
galadriel.castSpell("Свет Амана");
galadriel.sailToValinor();

console.log("Келебримбор");
celebrimbor.getInfo();
celebrimbor.useSpecialAbility();
celebrimbor.learnSpell("Ковка Колец", 50);
celebrimbor.castSpell("Ковка Колец");
celebrimbor.takeDamage(100);

console.log("Маэглин");
maeglin.getInfo();
maeglin.useSpecialAbility();
maeglin.poisonWeapon("Чёрный клинок", "Яд Унголиант");
maeglin.toggleShadowForm();
maeglin.absorbSoul();

console.log("Полиморфизм");
const elves = [legolas, galadriel, celebrimbor, maeglin];
elves.forEach(function(elf) {
  elf.useSpecialAbility();
});