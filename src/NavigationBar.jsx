import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';

const NavigationBarHeader = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <h1 className="navbar-brand" href="#">Demo</h1>
                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                    <Link className="Link-text" to="/jobs">Job </Link>
                    <Link  className="Link-text" to="/inbox">Inbox</Link>
                    <Link className="Link-text"  to="calendar">Calendar</Link>
                    <Link  className="Link-text"  to="/career">Career Page</Link>
                    <Link  className="Link-text"  to="/reports">Reports</Link>
                    </div>
                </div>
            </nav>
        </div>
    )
}
export default NavigationBarHeader;
