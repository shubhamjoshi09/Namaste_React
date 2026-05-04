{/* <div id= "parent">
    <div id="child">
        <h1 id="heading">hello world by react</h1>
    </div>
</div> */}

const parent  = React.createElement("div", {id: "parent"},// ReactElement(object) => HTML (Browser understanding)
       React.createElement("div", {id: "child1"},
       [React.createElement("h1", {key:1 , id: 1}, "hello world by react"),
       React.createElement("h2", {key:2 , id: 2}, "hello react"),
    ]),
       React.createElement("div", {id: "child2"},
       [React.createElement("h1", {key:1 , id: 1}, "hello world by react"),
       React.createElement("h2", {key:2 , id: 2}, "hello react"),
    ]),
);

const root = ReactDOM.createRoot(document.getElementById("root"));

console.log(parent);

root.render(parent);