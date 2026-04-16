import User from "./User/User";
import FakeData from "./Data/FakeData.json";
import Header from "./Header/Header";
import { useEffect, useState } from "react";
function App() {
  const [followers, setFollowers] = useState(() => {
    const saved = localStorage.getItem("followers");
    return saved ? JSON.parse(saved) : [];
  });
  const [loveReact, setLoveReact] = useState(() => {
    const saved = localStorage.getItem("react");
    return saved ? JSON.parse(saved) : [];
  });
  const [userIncome, setUserIncome] = useState(() => {
    const saved = localStorage.getItem("income");
    return saved ? JSON.parse(saved) : [];
  });
  const Data = FakeData;
  const handleAddFollowers = (follower) => {
    const exits = followers.find((f) => f.email === followers.email);
    if (!exits) {
      setFollowers([...followers, follower]);
    }
  };
  const handleIncome = (user) => {
    const exits = userIncome.find((u) => u.email === user.email);
    if (!exits) {
      setUserIncome([...userIncome, user]);
    }
  };
  const handReact = (React) => {
    const exits = loveReact.find((user) => user.email === loveReact.email);
    if (!exits) {
      setLoveReact([...loveReact, React]);
    }
  };
  const incomes = userIncome.reduce(
    (total, user) => total + user.yearlyIncome,
    0,
  );
  useEffect(() => {
    localStorage.setItem("followers", JSON.stringify(followers));
  }, [followers]);
  useEffect(() => {
    localStorage.setItem("react", JSON.stringify(loveReact));
  }, [loveReact]);
  useEffect(() => {
    localStorage.setItem("income", JSON.stringify(userIncome));
  }, [userIncome]);
  return (
    <>
      <Header
        followers={followers.length}
        income={incomes}
        loveReact={loveReact.length}
      />
      <div className="container">
        <div className="row g-4">
          {Data.map((user, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <User
                user={user}
                handleAddFollowers={handleAddFollowers}
                handleIncome={handleIncome}
                handReact={handReact}
                followers={followers}
                incomeUsers={userIncome}
                liked={loveReact}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
