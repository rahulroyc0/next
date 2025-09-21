import React from 'react'

const Header = () => {
    return (
        <div>
            <nav className="container flex items-center justify-between">
                <h1 className="text-bold">Home</h1>
                <div className="flex gap-2">
                    <h1>Performance</h1>
                    <h1>Reliability</h1>
                </div>
            </nav>
        </div>
    )
}

export default Header