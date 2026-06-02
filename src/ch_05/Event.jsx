function Event() {

    function handleOnClick(e) {
        console.log(e)
        console.log(e.target.name)
        console.log(e.target.textContent)
        alert(e.target.name + " " + e.target.textContent + " Button Clicked..")
    }

    return(
        <div>
            <button name='A' onClick={handleOnClick}>Click</button>
        </div>
    );
}

export default Event;