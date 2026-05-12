import './App.css';
import React, { useState } from 'react';
import { Button, Flex ,Modal,notification,Input } from 'antd';
import Welcome from './Welcome';
import { useEffect } from 'react';
import Loader from './Loader';

import 'antd/dist/reset.css';
import './App.css';

import { Card, QRCode, Typography,Space } from 'antd';

const { Title, Text } = Typography;

function App() {

  const [amount, setAmount] = React.useState("");
  const [upi, setUpi] = React.useState("john@ybl");

  const paymentLink = `upi://pay?pa=${upi}&pn=John&am=${amount}&cu=INR`;

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5"
      }}
    >

      <Card
        style={{
          width: 350,
          textAlign: "center",
          borderRadius: "10px"
        }}
      >

        <Title level={3}>Payment Gateway</Title>

        <Text>Scan QR Code to Pay</Text>

        <br /><br />

        <Input
          placeholder="Enter UPI ID"
          value={upi}
          onChange={(e) => setUpi(e.target.value)}
        />

        <br /><br />

        <Input
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <br /><br />

        <QRCode
          value={paymentLink || "-"}
          size={220}
        />

        <br /><br />

        <Space direction="vertical">

          <Text strong>UPI ID: {upi}</Text>

          <Text strong>Amount: ₹ {amount}</Text>

          <Button type="primary">
            Proceed Payment
          </Button>

        </Space>

      </Card>

    </div>
  );
}

export default App;



/* NOTIFICATION & MESSAGE
const App = () => {
 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
 
  const [api, contextHolder] = notification.useNotification();
 
  const saveData = () => {
 
    // validation
    if (name === "" || email === "") {
 
      api.error({
        message: 'Error',
        description: 'Please fill all fields',
        duration: 3,
      });
 
      return;
    }
 
    // create object
    const user = {
      name: name,
      email: email
    };
 
    // store in local storage
    localStorage.setItem("userinfo", JSON.stringify(user));
 
    // success notification
    api.success({
      message: 'Success',
      description: 'Data stored in local storage successfully',
      duration: 3,
    });
 
    // clear fields
    setName("");
    setEmail("");
  };
 
  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
 
      {contextHolder}
 
      <h2>User Form</h2>
 
      <Input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
 
      <Input
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
 
      <Button type="primary" onClick={saveData}>
        Save Data
      </Button>
 
    </div>
  );
};
 
export default App;

*/


/* LOADER 
const App = () =>
 
  {
 
  let [users,setUsers]=useState([]);
  
  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => setUsers(data));

   }, []);
 
    return(<>
   
   
    {
      users.length > 0? users.map((item) => (<h1 key={item.id}>{item.name}</h1>)): <Loader />
    }
 
 
    </>)
  }
 
 
export default App;
*/

/* MODAL
const App = () => {
 
  const [isModalOpen, setIsModalOpen] = useState(false);
 
  const [bookname, setBookname] = useState("");
  const [code, setCode] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
 
  const [books, setBooks] = useState([]);
 
  const showModal = () => {
    setIsModalOpen(true);
  };
 
  const handleOk = () => {
 
    const obj = {
      bookname,
      code,
      price,
      qty
    };
 
    setBooks([...books, obj]);
 
    setIsModalOpen(false);
 
    setBookname("");
    setCode("");
    setPrice("");
    setQty("");
  };
 
  const handleCancel = () => {
    setIsModalOpen(false);
  };
 
  return (
    <div style={{ padding: "20px" }}>
 
      <Button type="primary" onClick={showModal}>
        Add Book
      </Button>
 
      <Modal
        title="Book Form"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
 
        <input
          type="text"
          placeholder="Enter Book Name"
          value={bookname}
          onChange={(e) => setBookname(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="text"
          placeholder="Enter Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="number"
          placeholder="Enter Qty"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
 
      </Modal>
 
      <hr />
 
      <h2>Book List</h2>
 
      {
        books.map((b, index) => (
          <div key={index}>
            <h3>{b.bookname}</h3>
            <p>Code : {b.code}</p>
            <p>Price : {b.price}</p>
            <p>Qty : {b.qty}</p>
            <hr />
          </div>
        ))
      }
 
    </div>
  );
};
 
export default App;

*/

/* BUTTON
function App() {

  let [flag, setFlag] = useState(true);

  const showSS = () => {
    setFlag(!flag);
  };

  return (
    <div className="d1">

      <Flex gap="small" wrap>

        <Button onClick={showSS} type="text">
          Start
        </Button>

        <Button onClick={showSS} type="text">
          Stop
        </Button>

        <Button onClick={showSS} type="text">
          Resume
        </Button>

      </Flex>

      <Welcome/>

    </div>
  );
}
  export default App;

*/
