import User from "./components/User";
import withLoading from "./components/withLoading";

const UserWithLoading = withLoading(User);


function App() {

  return (
    <div>
      <h1>Higher Order Component Example</h1>

      <UserWithLoading
        isLoading={true}
        name="Jiji"
      />
    </div>
  );
}

export default App;