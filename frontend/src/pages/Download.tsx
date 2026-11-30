import { BookOpen, Code2, Container, ExternalLink, Github, Terminal } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const SOURCE_URL = 'https://github.com/AbhishekKansariwala/sauda'

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
      {children}
    </code>
  )
}

function CommandBlock({ lines }: { lines: string[] }) {
  return (
    <pre className="overflow-x-auto rounded-md border bg-muted/50 p-3 font-mono text-xs leading-relaxed">
      {lines.join('\n')}
    </pre>
  )
}

interface Option {
  id: string
  icon: typeof Terminal
  title: string
  description: string
  steps: ReactNode
  link: { href: string; label: string }
}

const options: Option[] = [
  {
    id: 'local',
    icon: Terminal,
    title: 'Run it on your computer',
    description: 'Python 3.12+, uv and Node 22+. Best for trying Sauda or trading from one machine.',
    steps: (
      <CommandBlock
        lines={[
          `git clone ${SOURCE_URL}.git`,
          'cd sauda',
          'cp .sample.env .env        # then set your broker keys and secrets',
          'uv run app.py',
        ]}
      />
    ),
    link: { href: `${SOURCE_URL}/blob/main/INSTALL.md`, label: 'Installation guide' },
  },
  {
    id: 'docker',
    icon: Container,
    title: 'Run it with Docker',
    description: 'One container with the web app and the WebSocket feed. Good for a VPS.',
    steps: <CommandBlock lines={['docker compose up -d --build']} />,
    link: { href: `${SOURCE_URL}/blob/main/DOCKER_README.md`, label: 'Docker guide' },
  },
  {
    id: 'sdk',
    icon: Code2,
    title: 'Python SDK',
    description: 'Place orders, stream quotes and compute indicators from your own scripts.',
    steps: (
      <CommandBlock
        lines={[
          'pip install -e ./sdk',
          'from sauda_sdk import api',
          'client = api(api_key="...", host="http://127.0.0.1:5000")',
        ]}
      />
    ),
    link: { href: `${SOURCE_URL}/tree/main/sdk`, label: 'SDK source' },
  },
  {
    id: 'api',
    icon: BookOpen,
    title: 'REST API collections',
    description: 'Ready-made Bruno and Postman collections for every /api/v1 endpoint.',
    steps: (
      <p className="text-sm text-muted-foreground">
        Open <Code>collections/sauda</Code> in Bruno, or import{' '}
        <Code>collections/postman/sauda.postman_collection.json</Code> into Postman, and set your
        API key in the environment.
      </p>
    ),
    link: { href: `${SOURCE_URL}/tree/main/collections`, label: 'Collections' },
  },
]

export default function Download() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="mb-10 space-y-3 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Get Sauda</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Sauda is self-hosted: you run it, your broker keys stay on your machine. It is free and
          open source under the AGPL-3.0.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              Source code
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/login">Open my Sauda</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {options.map((option) => (
          <Card key={option.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <option.icon className="h-5 w-5 text-primary" />
                {option.title}
              </CardTitle>
              <CardDescription>{option.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              {option.steps}
              <a
                href={option.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                {option.link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
