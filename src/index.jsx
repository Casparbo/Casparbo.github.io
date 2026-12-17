class ChatMessage {
	constructor(text, isPrompt=false) {
		if (text instanceof Object) {
			this.text = text.text;
			this.links = text.links;
			this.img = text.img
		} else {
			this.text = text;
		}
		this.isPrompt = isPrompt;
	}
}

class Chatbot {
	constructor(name="Chatbot") {
		this.name = name;
	}

	generateResponse(prompt) {
		return "Oopsie-woopsie, you got me! I am not actually an LLM. I'm just pretending.";
	}
}

class Socrates extends Chatbot {
	constructor() {
		super("Socrates");
		this.contextRequired = true;
	}

	generateResponse(prompt) {
		if(prompt.length >= 50)
			this.contextRequired = false;

		if(this.contextRequired)
			return "I hear you. Please provide additional context so I know exactly how to assist you.";
		else if(prompt.length > 10)
			return "Thank you for explaining yourself. This is a little chaotic. Can you pinpoint the exact issue?";
		else
			return "Thank you for breaking it down. But it seems like you have already arrived at the solution yourself.";
	}
}

class Alexandria extends Chatbot {
	constructor() {
		super("Alexandria");
		this.responses = {};

		fetch("content/alexandria.json")
			.then((response) => response.json())
			.then((data) => this.responses = data);
	}

	generateResponse(prompt) {
		let response = this.responses[prompt.toLowerCase()];

		if(response === undefined)
			return super.generateResponse(prompt);
		else
			return response;
	}
}

function Main() {
	const [messages, setMessages] = React.useState([]);
	const [model, setModel] = React.useState(new Chatbot("Pretender"));

	async function addPrompt(prompt) {
		response = model.generateResponse(prompt);
		promptMessage = new ChatMessage(prompt, true);
		responseMessage = new ChatMessage(response, false);
		responseText = responseMessage.text;

		for (var i = 0; i <= responseText.length; i++) {
			responseMessage.text = responseText.slice(0, i);
			setMessages([...messages, promptMessage, responseMessage]);
			container = document.querySelector("#chat-history");
			container.scrollTop = container.scrollHeight;
			await sleep(Math.random()*50);
		}
	}

	return (
		<>
		<div id="chat-history">
			<ChatHistory messages={messages}/>
		</div>
		<PromptInput addPrompt={addPrompt} model={model} setModel={setModel}/>
		</>
	);
}

function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

function ChatHistory({messages}) {
	return messages.map((msg, id) => {
		c = msg.isPrompt ? "prompt" : "";
		return <p className={c} key={id}>
				{msg.text.split("\n").map((par, jd) => <React.Fragment key={jd}>{par}<br/></React.Fragment>)}
				{msg.links && Object.keys(msg.links).map((key) => <React.Fragment key={key}><a href={msg.links[key]}>{key}</a><br/></React.Fragment>)}
				{msg.img && msg.img.map((img) => <img src={img} alt="There should be an image here"/>)}
			</p>
	});
}

function PromptInput({addPrompt, model, setModel}) {
	const [prompt, setPrompt] = React.useState("");
	const [showModels, setShowModels] = React.useState(false);
	function submit() {
		if (prompt.length > 0) {
			addPrompt(prompt);
			setPrompt("");
		}
	};

	const models = [new Chatbot("Pretender"), new Socrates(), new Alexandria()];

	return (
		<form onSubmit={(event) => {
			event.preventDefault();
			submit();
		}}>
			<textarea id="chatinput" placeholder="Chat with me..." onChange={(event) => setPrompt(event.target.value)}
				onKeyPress={(event) => {
				if (event.key === "Enter" && !event.shiftKey) {
					event.preventDefault();
					submit();
				}
			}} value={prompt}></textarea>
			<div id="prompt-menu">
				{showModels && <menu>
					{models.map((m, i) => <button className={m.name === model.name ? "current" : ""} key={i} onClick={(event) => {
						event.preventDefault();
						setModel(models[i]);
						setShowModels(false);
					}}>{m.name}</button>)}
				</menu>}
				{!showModels && <label onClick={() => setShowModels(true)}>{model.name}</label>}
				<input type="submit" value="Submit"/>
			</div>
		</form>
	);
}

const chats = ReactDOM.createRoot(document.getElementsByTagName('main')[0]);
chats.render(<Main/>);