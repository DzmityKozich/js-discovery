function extendClass(parent) {
  const ChildClass = class extends parent {
    sayChildHello() {
      console.log('child hello');
    }
  }

  return ChildClass;
}

class Parent {
  sayParentHello() {
    console.log('parent Hello');
  }
}

class AnotherParent {
  sayAnotherParentHello() {
    console.log('Another Parent Hello');
  }
}

const FirstClass = extendClass(Parent);
const obj1 = new FirstClass();

const SecondClass = extendClass(AnotherParent);
const obj2 = new SecondClass();

console.log('sayParentHello' in obj2);
console.log('sayChildHello' in obj2);