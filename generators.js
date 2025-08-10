function* logGeneartor() {
  console.log('Hello');
}

logGeneartor().next();
logGeneartor();

const fetchUsers = async () => {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    return { data };
  } catch (err) {
    return { err };
  }
};

function* userApiGenerator() {
  const { data, err } = yield fetchUsers();
  console.dir(data);
}

const usergen = userApiGenerator();

usergen.next().value.then((res) => {
  usergen.next(res);
});
