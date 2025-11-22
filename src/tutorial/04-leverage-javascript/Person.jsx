

const Person = ({id, name, nickName='ShakeAndBake',images}) => {

  const img = images?.[0]?.small?.url || 'https://www.svgrepo.com/show/506667/person.svg'

  return <div>
            <img src={img} alt={name} style={{width:'50px'}}/>
            <h2>{id} : {name}</h2>
            <p>Nickname : {nickName}</p>
        </div>;
};
export default Person;
  