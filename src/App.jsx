import React, { Component } from 'react';
import "./App.css"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      flights: [
        { id: 1, from: "Odessa", to: "Warsaw", basePrice: 5000, date: "2026-05-17", time: "10:00", },
        { id: 2, from: "Kyiv", to: "Charkiw", basePrice: 7000, date: "2026-08-11", time: "09:00", },
        { id: 3, from: "Lviv", to: "Lutsk", basePrice: 4000, date: "2026-05-20", time: "08:00", },
      ],
      bookings: [],
      isLoading: true,
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 2000);
    console.log(this.state.flights);
  };

  handleBook = (ticket) => {
    const newBooking = {
      ...ticket,
      bookingId: Date.now(),
    };
    this.setState({ bookings: [newBooking, ...this.state.bookings]});
  };

  removeBooking = (id) => {
    this.setState({ bookings: this.state.bookings.filter(b => b.bookingId !== id)});
  };

  render() {
    const {flights, bookings, isLoading} = this.state;
    const totalPrice = bookings.reduce((sum, item) => sum + item.finalPrice, 0);
    return (
      <div>App</div>
    );
  };
};

export default App;