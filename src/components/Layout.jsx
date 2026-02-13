/* 
Is going to wrap the whole app, it's going to be 
important for the header and the footer. 
*/


export default function Layout(props) {

    const {children} = props

    const header = (
        <header>
            <h1 className="text-gradient">The Grind Plan</h1>
            <p><strong>The 30 Simple Workouts Program</strong></p>
        </header>
    )

    const footer = (
        <footer>
            <p>Build by <a href="" target="_blank">Andrijana A.</a></p>
        </footer>
    )
    return (
        <>
            {header}

            {children}

            {footer}
        </>
    )
}