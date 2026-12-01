
import { useEffect, useState } from "react";

const URL = "http://127.0.0.1:3000/bolts";

export default function Shop() {
  const [book, setBook] = useState(null);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [count, setCount] = useState("");

  useEffect(function () {
    fetch(URL)
      .then(function (res) {
        if (!res.ok) throw new Error("Could not load the book.");
        return res.json();
      })
      .then(function (data) {
        setBook(data);
      })
      .catch(function () {
        setNote("Cannot connect to the server.");
      });
  }, []);

  function send(method) {
    const body = { name: name };

    if (method !== "DELETE") {
      const text = count.trim();

      body.boxes = /^[0-9]+$/.test(text)
        ? Number(text)
        : text;
    }

    fetch(URL, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { status: res.status, data: data };
        });
      })
      .then(function (result) {
        if (result.data.error) {
          setNote(result.data.error);
          return;
        }

        setNote("");
        setBook(result.data);
        setName("");
        setCount("");
      })
      .catch(function () {
        setNote("Cannot connect to the server.");
      });
  }

  if (book === null) {
    return (
      <main style={{ padding: 30, fontFamily: "Arial" }}>
        <h2>The Bolt Counter</h2>
        <p>{note || "Loading..."}</p>
      </main>
    );
  }

  return (
    <main
      style={{
        fontFamily: "Segoe UI, Arial, sans-serif",
        maxWidth: 750,
        margin: "40px auto",
        padding: 25,
        backgroundColor: "#f4f4f4",
        borderRadius: 12
      }}
    >
      <h1 style={{ color: "dimgray", textAlign: "center" }}>
        The Bolt Counter
      </h1>

      <p style={{ textAlign: "center" }}>
        Roll Number: {book.roll}
      </p>

      <h2>Sales Book</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white"
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "dimgray", color: "white" }}>
            <th style={{ padding: 12 }}>Customer</th>
            <th style={{ padding: 12 }}>Boxes</th>
            <th style={{ padding: 12 }}>Money</th>
          </tr>
        </thead>

        <tbody>
          {book.rows.map(function (row) {
            return (
              <tr key={row._id || row.name}>
                <td style={{ padding: 12, textAlign: "center" }}>
                  {row.name}
                </td>

                <td style={{ padding: 12, textAlign: "center" }}>
                  {row.boxes}
                </td>

                <td style={{ padding: 12, textAlign: "center" }}>
                  {row.money}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h2
        style={{
          textAlign: "center",
          color: "dimgray",
          fontSize: 32,
          marginTop: 25
        }}
      >
        Money {book.sum}
      </h2>

      <p style={{ textAlign: "center" }}>
        One box = Rs. 87
      </p>

      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: 25
        }}
      >
        <input
          placeholder="Customer name"
          value={name}
          onChange={function (e) {
            setName(e.target.value);
          }}
          style={{ padding: 12, fontSize: 16 }}
        />

        <input
          placeholder="Number of boxes"
          value={count}
          onChange={function (e) {
            setCount(e.target.value);
          }}
          style={{ padding: 12, fontSize: 16 }}
        />

        <button onClick={function () { send("POST"); }}>
          Add
        </button>

        <button onClick={function () { send("PUT"); }}>
          Change
        </button>

        <button onClick={function () { send("DELETE"); }}>
          Remove
        </button>
      </div>

      <p
        style={{
          textAlign: "center",
          color: "red",
          fontWeight: "bold"
        }}
      >
        {note}
      </p>
    </main>
  );
}
