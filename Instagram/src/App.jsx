import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggesstion from './Suggesstion'
import "./index.css"
function App() {
  return (
    <div className="d-flex vh-100">     {/*these d-flex is for display all div tag vertical in web page flex */}
      <div className="w-20"><Sidebar /></div>
      <div className="w-50 "><Feed /></div>
      <div className="w-30"><Suggesstion /></div>
    </div>
  )
}
/*w-25 w-50 w-75 w-100 mw-100 h-25 h-50 h-75 h-100 mh-100*/
export default App