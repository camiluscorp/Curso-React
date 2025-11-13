

export const BasicTypes = () => {
    const name:string = 'Fernando';
    const age:number = 37;
    const isActive:boolean = true;
    const powers:string[] = ['react', 'reactNative', 'angular', 'vue', 'qwik'];

    //powers.push('next');
  return (
   <>
    <h3> Tipos Basicos</h3>
    {name} {age} {isActive ? 'true' : 'false'}
    <br/>

    {powers.join(', ')}
   </>
  )
}
