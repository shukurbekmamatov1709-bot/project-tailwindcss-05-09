import Button from "./components/UI/Button";

const App = () => {
  return (
    <div className="flex gap-4 m-5">
      <Button>По умолчанию</Button>
      <Button>Наведение</Button>
      <Button>Клик</Button>
      <Button disabled>Отключено</Button>
    </div>
  );
};

export default App;