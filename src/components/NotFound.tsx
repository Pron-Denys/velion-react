import "./NotFound.css"

function NotFound() {
    return (
        <div className="not-found">
            <h2>Lost your way?</h2>
            <p>Sorry, we can't find that page. You'll find lots to explore on the home page.</p>
            <button onClick={() => window.location.href = '/Home'}>Velion Home</button>
        </div>
    )
}

export default NotFound;