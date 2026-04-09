import React from 'react';
import NavigationBarHeader from './NavigationBar'
import Jobs from './jobs'

export  class Home extends React.Component {
  render() {
    return (
      <div>
        <div>
          <NavigationBarHeader />
          <div>
            <Jobs />
          </div>
        </div>
      </div>
    );
  }
}


