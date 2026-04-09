import { useState } from 'react'
import { Route, Switch } from 'wouter'
import Home from './pages/Home'
import Vocabulary from './pages/Vocabulary'
import Grammar from './pages/Grammar'
import Conversations from './pages/Conversations'
import Practice from './pages/Practice'
import Navigation from './components/Navigation'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50">
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/vocabulary" component={Vocabulary} />
        <Route path="/grammar" component={Grammar} />
        <Route path="/conversations" component={Conversations} />
        <Route path="/practice" component={Practice} />
      </Switch>
    </div>
  )
}

export default App
