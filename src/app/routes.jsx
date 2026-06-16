import React from 'react'
import { Routes, Route } from 'react-router'
import { PATHS } from "@core/config/paths"
import AppLayout from "@layouts/AppLayout"
import Home from '@/features/home'

const routes = [
  {
    layout: AppLayout,
    children: [
      {
        path: PATHS.HOME,
        component: Home
      }
    ]
  }
]

const useRoutes = () => {
  return (
    <Routes>
      {
        routes.map((route, index) => {
          const Layout = route.layout || React.Fragment
          const Page = route.component

          return (
            <Route key={index} path={route.path} element={
              <Layout>
                <Page />
              </Layout>
            }>
              {
                route.children && route.children.map((child, index) => {
                  const ChildLayout = child.layout || React.Fragment
                  const ChildPage = child.component

                  return (
                    <Route key={index} path={child.path} element={
                      <ChildLayout>
                        <ChildPage />
                      </ChildLayout>
                    } />
                  )
                })
              }
            </Route>
          )
        })
      }
    </Routes>
  )
}

export default useRoutes