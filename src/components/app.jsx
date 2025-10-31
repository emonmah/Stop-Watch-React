import React from 'react'
import './app.style.css'

class App extends React.Component{
    state = {
        count: 0
    };

    intervalId = null;

    increment = (time)=>{
        this.setState({count:this.state.count+time})
    };
    decrement = ()=>{
        if(this.state.count > 0)
        this.setState({count:this.state.count-1})
    };
    startTimer = ()=>{
        if(this.state.count > 0 && !this.intervalId){
          this.intervalId =   setInterval(()=>{
                this.setState({count:this.state.count-1},
                    ()=>{
                        if(this.state.count === 0){
                            alert('Timer finished')
                            clearInterval(this.intervalId)
                            this.intervalId = null
                        }
                    }
                )
            }, 1000)
        }
    }

    stopTimer = ()=>{
        if(this.intervalId){
            clearInterval(this.intervalId)
            this.intervalId = null
        }
    }
    ResetTimer = ()=>{
        this.setState({count:0})
        clearInterval(this.intervalId)
        this.intervalId = null
    }
    render(){
        return (
            <div className='Container'>
                <div>
                    <button onClick={this.decrement} className='btn'>-1s</button>
                    <span>{Math.floor(this.state.count/3600)}:{Math.floor((this.state.count % 3600)/60)}:{this.state.count%60}</span>
                    <button onClick={() => this.increment(1)} className='btn'>+1s</button>
                    <button onClick={() => this.increment(10)} className='btn'>+10s</button>
                    <button onClick={() => this.increment(30)} className='btn'>+30s</button>
                    <button onClick={() => this.increment(1800)} className='btn'>+30mins</button>
                </div>
                <div>
                    <button onClick={this.startTimer} className='btn'> Start</button>
                    <button onClick={this.stopTimer} className='btn'> Stop</button>
                    <button onClick={this.ResetTimer} className='btn'> Reset</button>
                </div>
            </div>
        );
    }
}

export default App;