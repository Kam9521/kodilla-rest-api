import { Alert, Container, Progress } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import {
  getConcerts,
  getRequest,
  loadConcertsRequest,
} from "../../../redux/concertsRedux";

const workshopsByDay = {
  1: '"Rock Music Style", "How to make you voice grooowl", "Make your voice stronger", "History of Rock"',
  2: '"Find your real tune", "Find your real YOU", "Fell the music", "Jam session"',
  3: '"Increase your vocal range", "How to properly warmup before singing", "It\'s time for YOU!"',
};

const dayNames = {
  1: "Day one",
  2: "Day Two",
  3: "Day three",
};

const Prices = () => {
  const dispatch = useDispatch();
  const concerts = useSelector(getConcerts);
  const request = useSelector(getRequest);

  useEffect(() => {
    dispatch(loadConcertsRequest());
  }, [dispatch]);

  if (request.pending) {
    return <Progress animated color="primary" value={50} />;
  }

  if (request.error) {
    return <Alert color="warning">{request.error}</Alert>;
  }

  if (!request.success || !concerts.length) {
    return <Alert color="info">No concerts</Alert>;
  }

  return (
    <Container>
      <h1>Prices</h1>

      <p>
        Prices may differ according the day of the festival. Remember that
        ticket includes not only the star performance, but also 10+ workshops.
        We gathered several genre teachers to help you increase your vocal
        skills, as well as self confidence.
      </p>

      <Alert color="info">
        Attention!{" "}
        <strong>
          Children under 4 can go freely with you without any other fee!
        </strong>
      </Alert>

      {concerts
        .sort((a, b) => a.day - b.day)
        .map((concert) => (
          <div key={concert.id}>
            <h2>{dayNames[concert.day]}</h2>
            <p>Price: {concert.price}$</p>
            <p>Workshops: {workshopsByDay[concert.day]}</p>
          </div>
        ))}
    </Container>
  );
};

export default Prices;
