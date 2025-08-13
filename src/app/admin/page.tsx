export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        ダッシュボード
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-lg font-medium text-gray-900">
                  記事管理
                </div>
              </div>
            </div>
            <div className="mt-1">
              <p className="text-sm text-gray-500">
                記事の投稿・編集・削除
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-lg font-medium text-gray-900">
                  アクセス解析
                </div>
              </div>
            </div>
            <div className="mt-1">
              <p className="text-sm text-gray-500">
                PV数・人気記事の確認
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-lg font-medium text-gray-900">
                  設定
                </div>
              </div>
            </div>
            <div className="mt-1">
              <p className="text-sm text-gray-500">
                サイト設定・カテゴリ管理
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}