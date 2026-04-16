import { Heart, UserPlus, CircleDollarSign, DollarSign } from "lucide-react";
import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const User = (props) => {
  const { name, email, profilePhoto, username, yearlyIncome } = props.user;
  const isFollowed = props.followers.find((f) => f.email === props.user.email);
  const isIncomeAdded = props.incomeUsers.find(
    (u) => u.email === props.user.email,
  );
  const isLiked = props.liked.find((f) => f.email === props.user.email);
  return (
    <>
      <div className="container">
        <Card>
          <Card.Img
            variant="top"
            src={profilePhoto}
            style={{
              width: 150,
              height: 150,
              borderRadius: "50%",
              margin: "10px auto",
            }}
          />
          <span className="border-bottom mx-3"></span>
          <Card.Body className="text-center">
            <Card.Title>{name}</Card.Title>
            <Card.Text>{username}</Card.Text>
            <Card.Text>{email}</Card.Text>
            <Card.Text>
              <DollarSign color="#ff8800" />
              {yearlyIncome}
            </Card.Text>
            <div className="iconBox">
              <Button
                variant={isFollowed ? "info" : "primary"}
                className="m-2"
                disabled={isFollowed}
                onClick={() => props.handleAddFollowers(props.user)}
              >
                {isFollowed ? "Following" : <UserPlus />}
              </Button>
              <Button
                variant={isIncomeAdded ? "secondary" : "danger"}
                className="m-2"
                onClick={() => props.handleIncome(props.user)}
                disabled={isIncomeAdded}
              >
                {isIncomeAdded ? "added" : <CircleDollarSign />}
              </Button>
              <Button
                variant={isLiked ? "warning" : "success"}
                className="m-2"
                onClick={() => props.handReact(props.user)}
                disabled={isLiked}
              >
                {isLiked ? "Liked" : <Heart />}
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </>
  );
};

export default User;
