const dummyData=[
    {
        title:"Transactions every 24 hours",
        value:"44 million"
    },
    {
        title:"Assets under holding",
        value:"$119 trillion"
    },
    {
        title:"New users annually",
        value:"46,000"
    },
    {
        title:"Countries served",
        value:"100+"
    }
]
const Stats=()=>{
    return <div className="bg-white py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
        {dummyData.map((item)=><div className="mx-auto flex max-w-xs flex-col gap-y-4">
          <dt className="text-base/7 text-gray-600">{item.title}</dt>
          <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">{item.value}</dd>
        </div>)}
      </dl>
    </div>
  </div>
  
}
export default Stats;